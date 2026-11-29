"""
SIGHTLINES -> STADIUM
A procedural cinematic for Blender 5.x (Cycles).

A single glowing focal point on the touchline emits cyan sightline rays.
Each ray fixes the height of one riser (C-value sightline method), the tiers
bloom upward like petals around the bowl as glowing wireframe, a wipe turns
the wireframe into concrete and seating, the floodlights ignite through the
volumetric haze and the crowd materialises while the camera orbits.

Usage
  GUI  : open Blender > Scripting > open this file > Run Script
  CLI  : blender -b -P stadium_sightlines.py -- [options]

Options (after the "--")
  --preview          960x540, low samples (fast look-dev)
  --res WxH          override resolution            (default 3840x2160)
  --samples N        override Cycles samples        (default 256)
  --render           render the animation after building the scene
  --frames A-B       frame range to render          (default 1-480)
  --step N           render every Nth frame
  --out PATH         output prefix                   (default //render/frame_)
  --save PATH.blend  save the built scene
"""

import bpy
import bmesh
import math
import random
import sys
from mathutils import Vector, Matrix

# ----------------------------------------------------------------------------
# arguments
# ----------------------------------------------------------------------------
ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []


def arg(name, default=None):
    if name in ARGS:
        i = ARGS.index(name)
        if i + 1 < len(ARGS) and not ARGS[i + 1].startswith("--"):
            return ARGS[i + 1]
        return True
    return default


PREVIEW = bool(arg("--preview", False))
RES = arg("--res", "960x540" if PREVIEW else "3840x2160")
SAMPLES = int(arg("--samples", 24 if PREVIEW else 256))
FRAMES = arg("--frames", "1-480")
STEP = int(arg("--step", 1))
OUT = arg("--out", "//render/frame_")
SAVE = arg("--save", None)
DO_RENDER = bool(arg("--render", False))

FPS = 24
F_END = 480
random.seed(7)

# ----------------------------------------------------------------------------
# fresh scene
# ----------------------------------------------------------------------------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.name = "Sightlines"
scene.render.fps = FPS
scene.frame_start = 1
scene.frame_end = F_END
PREFS = bpy.context.preferences.edit


def interp(kind):
    PREFS.keyframe_new_interpolation_type = kind
    PREFS.keyframe_new_handle_type = "AUTO_CLAMPED"


interp("BEZIER")

# ----------------------------------------------------------------------------
# geometry constants
# ----------------------------------------------------------------------------
PITCH_L, PITCH_W = 105.0, 68.0
HL, HW = PITCH_L / 2, PITCH_W / 2
A, B, RC = 60.5, 40.0, 18.0          # stand front line: rounded rectangle
AA, BB = A - RC, B - RC
NSEG = 56                             # petals around the bowl
NST = 5                               # stations per petal (curvature)
UP = Vector((0, 0, 1))


def _straight(p0, d, length):
    n = (d[1], -d[0])

    def f(u):
        return (p0[0] + d[0] * u, p0[1] + d[1] * u), n, d
    return length, f


def _arc(c, th0):
    def f(u):
        th = th0 + u / RC
        return ((c[0] + RC * math.cos(th), c[1] + RC * math.sin(th)),
                (math.cos(th), math.sin(th)), (-math.sin(th), math.cos(th)))
    return math.pi / 2 * RC, f


PIECES = [
    _straight((0, -B), (1, 0), AA),
    _arc((AA, -BB), -math.pi / 2),
    _straight((A, -BB), (0, 1), 2 * BB),
    _arc((AA, BB), 0.0),
    _straight((AA, B), (-1, 0), 2 * AA),
    _arc((-AA, BB), math.pi / 2),
    _straight((-A, BB), (0, -1), 2 * BB),
    _arc((-AA, -BB), math.pi),
    _straight((-AA, -B), (1, 0), AA),
]
PERIM = sum(p[0] for p in PIECES)


def front(s):
    """point, outward normal, tangent on the stand front line at arc length s"""
    s = s % PERIM
    for length, f in PIECES:
        if s <= length + 1e-9:
            p, n, t = f(s)
            return Vector((p[0], p[1], 0)), Vector((n[0], n[1], 0)), Vector((t[0], t[1], 0))
        s -= length
    p, n, t = PIECES[-1][1](PIECES[-1][0])
    return Vector((p[0], p[1], 0)), Vector((n[0], n[1], 0)), Vector((t[0], t[1], 0))


def W(s, d, z):
    p, n, _ = front(s)
    return p + n * d + UP * z


# ----------------------------------------------------------------------------
# sightline section (C-value method)
#   N = (R + C) * (D + T) / D - R
# ----------------------------------------------------------------------------
RUN = 7.0          # focal point (touchline) to stand front
EYE = 1.15         # seated eye height above tread
C_VAL = 0.09       # 90 mm C-value
T1, N1 = 0.80, 22  # lower tier tread / rows
T2, N2 = 0.90, 18  # upper tier tread / rows
MAX_RISER = 0.62


def sightline_rows(d_start, h0, tread, rows):
    hs = [h0]
    e = h0 + EYE
    for i in range(1, rows):
        d_prev = RUN + d_start + (i - 1) * tread + 0.5
        d_next = d_prev + tread
        e_next = (e + C_VAL) * d_next / d_prev
        riser = min(max(e_next - e, 0.15), MAX_RISER)
        e += riser
        hs.append(round(e - EYE, 3))
    return hs


H1 = sightline_rows(0.0, 1.2, T1, N1)
D_LOW_END = N1 * T1
DU = D_LOW_END - 7.0                                   # upper tier overhang
ZF = max(H1[i] for i in range(N1) if i * T1 >= DU - T1) + 3.4  # soffit clears heads
HU0 = ZF + 1.8
H2 = sightline_rows(DU + 0.25, HU0, T2, N2)
D_UP_END = DU + 0.25 + N2 * T2
ZB = H2[-1] - 2.6
H_TOP = H2[-1] + 1.2


def soffit(d):
    return ZF + (ZB - ZF) * (d - DU) / (D_UP_END + 0.3 - DU)


PROFILE_LOW = [(0.0, 0.0), (0.0, H1[0])]
for i in range(N1):
    PROFILE_LOW.append(((i + 1) * T1, H1[i]))
    if i + 1 < N1:
        PROFILE_LOW.append(((i + 1) * T1, H1[i + 1]))
PROFILE_LOW += [(D_LOW_END, H1[-1] + 1.1), (D_LOW_END + 0.3, H1[-1] + 1.1), (D_LOW_END + 0.3, 0.0)]

PROFILE_UP = [(DU, ZF), (DU, HU0 + 0.9), (DU + 0.25, HU0 + 0.9), (DU + 0.25, HU0)]
for i in range(N2):
    PROFILE_UP.append((DU + 0.25 + (i + 1) * T2, H2[i]))
    if i + 1 < N2:
        PROFILE_UP.append((DU + 0.25 + (i + 1) * T2, H2[i + 1]))
PROFILE_UP += [(D_UP_END, H_TOP), (D_UP_END + 0.3, H_TOP), (D_UP_END + 0.3, ZB)]

DC0 = D_UP_END - 2.2
PROFILE_CORE = [(DC0, 0.0), (D_UP_END + 0.3, 0.0), (D_UP_END + 0.3, ZB), (DC0, soffit(DC0))]

ROWS = ([(i * T1 + 0.5, H1[i], "low", i) for i in range(N1)] +
        [(DU + 0.25 + i * T2 + 0.55, H2[i], "up", i) for i in range(N2)])

print(f"[sightlines] lower tier top {H1[-1]:.2f} m, upper tier {HU0:.2f}->{H2[-1]:.2f} m, "
      f"perimeter {PERIM:.1f} m")

# ----------------------------------------------------------------------------
# helpers: objects, meshes, keys
# ----------------------------------------------------------------------------
COLL = {}


def coll(name):
    if name not in COLL:
        c = bpy.data.collections.new(name)
        scene.collection.children.link(c)
        COLL[name] = c
    return COLL[name]


def mesh_obj(name, verts, faces, collection, attrs=None, smooth=False):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    me.validate(clean_customdata=False)
    if attrs:
        for an, vals in attrs.items():
            a = me.attributes.new(an, "FLOAT", "POINT")
            a.data.foreach_set("value", vals)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me)
    bm.free()
    if smooth:
        for p in me.polygons:
            p.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    coll(collection).objects.link(ob)
    return ob


def add_box(verts, faces, c, ex, ey, ez, hx, hy, hz):
    b = len(verts)
    for sx in (-1, 1):
        for sy in (-1, 1):
            for sz in (-1, 1):
                verts.append(c + ex * (sx * hx) + ey * (sy * hy) + ez * (sz * hz))
    # index = b + (sx>0)*4 + (sy>0)*2 + (sz>0)
    faces += [(b + 0, b + 1, b + 3, b + 2), (b + 4, b + 6, b + 7, b + 5),
              (b + 0, b + 4, b + 5, b + 1), (b + 2, b + 3, b + 7, b + 6),
              (b + 0, b + 2, b + 6, b + 4), (b + 1, b + 5, b + 7, b + 3)]


def key(target, path, frame, value, index=-1):
    if index >= 0:
        getattr(target, path)[index] = value
        target.keyframe_insert(path, index=index, frame=frame)
    elif path.startswith('["'):
        target[path[2:-2]] = value
        target.keyframe_insert(path, frame=frame)
    else:
        setattr(target, path, value)
        target.keyframe_insert(path, frame=frame)


def prop(ob, name, value=0.0):
    ob[name] = value


def ramp(target, path, f0, f1, v0, v1):
    key(target, path, f0, v0)
    key(target, path, f1, v1)


# ----------------------------------------------------------------------------
# materials
# ----------------------------------------------------------------------------
CYAN = (0.05, 0.85, 1.0, 1.0)


class NT:
    """tiny node-tree builder"""

    def __init__(self, mat):
        self.nt = mat.node_tree
        self.nt.nodes.clear()
        self.out = self.nt.nodes.new("ShaderNodeOutputMaterial")

    def n(self, t, **kw):
        node = self.nt.nodes.new(t)
        for k, v in kw.items():
            if k.startswith("i_"):
                node.inputs[k[2:].replace("_", " ")].default_value = v
            else:
                setattr(node, k, v)
        return node

    def link(self, a, b):
        self.nt.links.new(a, b)

    def math(self, op, a, b=None, clamp=False):
        m = self.n("ShaderNodeMath", operation=op, use_clamp=clamp)
        for i, v in enumerate((a, b)):
            if v is None:
                continue
            if isinstance(v, (int, float)):
                m.inputs[i].default_value = v
            else:
                self.link(v, m.inputs[i])
        return m.outputs[0]

    def objattr(self, name):
        return self.n("ShaderNodeAttribute", attribute_type="OBJECT", attribute_name=name).outputs["Fac"]

    def geoattr(self, name):
        return self.n("ShaderNodeAttribute", attribute_type="GEOMETRY", attribute_name=name).outputs["Fac"]

    def world_z(self):
        sep = self.n("ShaderNodeSeparateXYZ")
        self.link(self.n("ShaderNodeNewGeometry").outputs["Position"], sep.inputs[0])
        return sep.outputs["Z"]

    def emission(self, color, strength):
        e = self.n("ShaderNodeEmission", i_Color=color)
        if isinstance(strength, (int, float)):
            e.inputs["Strength"].default_value = strength
        else:
            self.link(strength, e.inputs["Strength"])
        return e.outputs[0]

    def mix(self, fac, a, b):
        m = self.n("ShaderNodeMixShader")
        if isinstance(fac, (int, float)):
            m.inputs[0].default_value = fac
        else:
            self.link(fac, m.inputs[0])
        self.link(a, m.inputs[1])
        self.link(b, m.inputs[2])
        return m.outputs[0]

    def add(self, a, b):
        m = self.n("ShaderNodeAddShader")
        self.link(a, m.inputs[0])
        self.link(b, m.inputs[1])
        return m.outputs[0]

    def transparent(self):
        return self.n("ShaderNodeBsdfTransparent").outputs[0]

    def finish(self, shader, volume=None):
        if shader is not None:
            self.link(shader, self.out.inputs["Surface"])
        if volume is not None:
            self.link(volume, self.out.inputs["Volume"])


def new_mat(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    return m, NT(m)


def reveal_mask(t):
    """world-Z wipe driven by object props 'reveal' (0..1) and 'hmax' (m).
    returns (mask, band) sockets."""
    z = t.world_z()
    r = t.objattr("reveal")
    hmax = t.objattr("hmax")
    edge = t.math("SUBTRACT", t.math("MULTIPLY", r, t.math("ADD", hmax, 4.0)), 2.0)
    mask = t.math("LESS_THAN", z, edge)
    band = t.math("LESS_THAN", t.math("ABSOLUTE", t.math("SUBTRACT", z, edge)), 0.35)
    return mask, band


def concrete_principled(t, tint=(1, 1, 1)):
    pos = t.n("ShaderNodeNewGeometry").outputs["Position"]
    noise = t.n("ShaderNodeTexNoise", i_Scale=0.35, i_Detail=8.0, i_Roughness=0.62)
    t.link(pos, noise.inputs["Vector"])
    cr = t.n("ShaderNodeValToRGB")
    cr.color_ramp.elements[0].position = 0.35
    cr.color_ramp.elements[0].color = (0.30 * tint[0], 0.295 * tint[1], 0.28 * tint[2], 1)
    cr.color_ramp.elements[1].position = 0.7
    cr.color_ramp.elements[1].color = (0.52 * tint[0], 0.51 * tint[1], 0.48 * tint[2], 1)
    t.link(noise.outputs["Fac"], cr.inputs["Fac"])
    fine = t.n("ShaderNodeTexNoise", i_Scale=18.0, i_Detail=4.0)
    t.link(pos, fine.inputs["Vector"])
    bump = t.n("ShaderNodeBump", i_Strength=0.18, i_Distance=0.02)
    t.link(fine.outputs["Fac"], bump.inputs["Height"])
    p = t.n("ShaderNodeBsdfPrincipled", i_Roughness=0.88)
    t.link(cr.outputs["Color"], p.inputs["Base Color"])
    t.link(bump.outputs["Normal"], p.inputs["Normal"])
    return p.outputs[0]


def mat_concrete():
    m, t = new_mat("Concrete_Reveal")
    mask, band = reveal_mask(t)
    surf = t.mix(mask, t.transparent(), concrete_principled(t))
    glow = t.emission(CYAN, t.math("MULTIPLY", band, 14.0))
    t.finish(t.add(surf, glow))
    return m


def mat_wire():
    m, t = new_mat("Wire_Cyan")
    mask, _ = reveal_mask(t)
    pulse = t.math("ADD", t.math("MULTIPLY", t.objattr("wire_boost"), 6.0), 2.2)
    t.finish(t.mix(mask, t.emission(CYAN, pulse), t.transparent()))
    return m


def mat_seats():
    m, t = new_mat("Seats_Reveal")
    mask, band = reveal_mask(t)
    r = t.n("ShaderNodeObjectInfo").outputs["Random"]
    cr = t.n("ShaderNodeValToRGB")
    cr.color_ramp.elements[0].color = (0.012, 0.05, 0.22, 1)
    cr.color_ramp.elements[1].color = (0.02, 0.09, 0.32, 1)
    t.link(r, cr.inputs["Fac"])
    p = t.n("ShaderNodeBsdfPrincipled", i_Roughness=0.38, i_Specular_IOR_Level=0.6)
    t.link(cr.outputs["Color"], p.inputs["Base Color"])
    surf = t.mix(mask, t.transparent(), p.outputs[0])
    t.finish(t.add(surf, t.emission(CYAN, t.math("MULTIPLY", band, 10.0))))
    return m


def mat_crowd():
    m, t = new_mat("Crowd")
    rnd = t.geoattr("rnd")
    col = t.geoattr("col")
    part = t.geoattr("part")
    crowd = t.objattr("crowd")
    edge = t.math("SUBTRACT", t.math("MULTIPLY", crowd, 1.3), 0.1)   # 1.2 when done: no flash left
    vis = t.math("LESS_THAN", rnd, edge)
    flash = t.math("MULTIPLY", t.math("LESS_THAN", t.math("ABSOLUTE",
                   t.math("SUBTRACT", rnd, t.math("SUBTRACT", edge, 0.04))), 0.03), 12.0)
    shirts = t.n("ShaderNodeValToRGB")
    shirts.color_ramp.interpolation = "CONSTANT"
    el = shirts.color_ramp.elements
    palette = [(0.0, (0.01, 0.03, 0.16)), (0.30, (0.75, 0.75, 0.75)), (0.45, (0.08, 0.32, 0.75)),
               (0.58, (0.55, 0.02, 0.02)), (0.68, (0.75, 0.52, 0.03)), (0.76, (0.015, 0.015, 0.015)),
               (0.86, (0.25, 0.25, 0.27)), (0.94, (0.02, 0.2, 0.08))]
    el[0].position, el[0].color = palette[0][0], (*palette[0][1], 1)
    el[1].position, el[1].color = palette[1][0], (*palette[1][1], 1)
    for pos, c in palette[2:]:
        e = el.new(pos)
        e.color = (*c, 1)
    t.link(col, shirts.inputs["Fac"])
    skin = t.n("ShaderNodeValToRGB")
    skin.color_ramp.elements[0].color = (0.10, 0.05, 0.03, 1)
    skin.color_ramp.elements[1].color = (0.62, 0.40, 0.30, 1)
    t.link(col, skin.inputs["Fac"])
    mixc = t.n("ShaderNodeMix", data_type="RGBA")
    t.link(part, mixc.inputs["Factor"])
    t.link(shirts.outputs["Color"], mixc.inputs[6])
    t.link(skin.outputs["Color"], mixc.inputs[7])
    p = t.n("ShaderNodeBsdfPrincipled", i_Roughness=0.75)
    t.link(mixc.outputs[2], p.inputs["Base Color"])
    surf = t.mix(vis, t.transparent(), p.outputs[0])
    t.finish(t.add(surf, t.emission(CYAN, flash)))
    return m


def mat_emit_prop(name, color, strength, propname="lit"):
    m, t = new_mat(name)
    s = t.math("MULTIPLY", t.objattr(propname), strength)
    t.finish(t.mix(t.math("GREATER_THAN", t.objattr(propname), 0.001),
                   t.transparent(), t.emission(color, s)))
    return m


def mat_led_boards():
    m, t = new_mat("LED_Boards")
    lit = t.objattr("lit")
    tc = t.n("ShaderNodeTexCoord")
    wave = t.n("ShaderNodeTexWave", wave_type="BANDS", bands_direction="X",
               i_Scale=0.6, i_Distortion=0.0, i_Detail=0.0)
    t.link(tc.outputs["Object"], wave.inputs["Vector"])
    cr = t.n("ShaderNodeValToRGB")
    cr.color_ramp.elements[0].color = (0.0, 0.45, 1.0, 1)
    cr.color_ramp.elements[1].color = (0.85, 0.95, 1.0, 1)
    t.link(wave.outputs["Fac"], cr.inputs["Fac"])
    e = t.n("ShaderNodeEmission")
    t.link(cr.outputs["Color"], e.inputs["Color"])
    t.link(t.math("MULTIPLY", lit, 5.0), e.inputs["Strength"])
    dark = t.n("ShaderNodeBsdfPrincipled", i_Base_Color=(0.01, 0.01, 0.012, 1), i_Roughness=0.3)
    surf = t.mix(t.objattr("reveal"), t.transparent(), t.add(dark.outputs[0], e.outputs[0]))
    t.finish(surf)
    return m


def mat_rays():
    m, t = new_mat("Sightline_Rays")
    ray = t.objattr("ray")
    t.finish(t.mix(t.math("MINIMUM", ray, 1.0), t.transparent(),
                   t.emission(CYAN, t.math("MULTIPLY", ray, 9.0))))
    return m


def mat_markings():
    m, t = new_mat("Pitch_Markings")
    lit = t.objattr("lit")
    paint = t.n("ShaderNodeBsdfPrincipled", i_Base_Color=(0.85, 0.85, 0.82, 1), i_Roughness=0.7)
    neon = t.emission(CYAN, t.math("MULTIPLY", t.math("SUBTRACT", 1.0, lit), 5.0))
    t.finish(t.mix(lit, neon, paint.outputs[0]))
    return m


def mat_grass():
    m, t = new_mat("Grass")
    tc = t.n("ShaderNodeTexCoord").outputs["Object"]
    sep = t.n("ShaderNodeSeparateXYZ")
    t.link(tc, sep.inputs[0])
    stripe = t.math("MODULO", t.math("FLOOR", t.math("DIVIDE", t.math("ADD", sep.outputs["X"], 200.0),
                                                       PITCH_L / 18)), 2.0)
    noise = t.n("ShaderNodeTexNoise", i_Scale=0.12, i_Detail=6.0)
    t.link(tc, noise.inputs["Vector"])
    cmix = t.n("ShaderNodeMix", data_type="RGBA", i_Factor=0.5)
    cmix.inputs[6].default_value = (0.035, 0.12, 0.025, 1)
    cmix.inputs[7].default_value = (0.055, 0.17, 0.035, 1)
    t.link(stripe, cmix.inputs["Factor"])
    vary = t.n("ShaderNodeMix", data_type="RGBA", blend_type="MULTIPLY")
    vary.inputs["Factor"].default_value = 0.15
    t.link(cmix.outputs[2], vary.inputs[6])
    t.link(noise.outputs["Fac"], vary.inputs[7])
    fine = t.n("ShaderNodeTexNoise", i_Scale=180.0, i_Detail=2.0)
    t.link(tc, fine.inputs["Vector"])
    bump = t.n("ShaderNodeBump", i_Strength=0.35, i_Distance=0.01)
    t.link(fine.outputs["Fac"], bump.inputs["Height"])
    p = t.n("ShaderNodeBsdfPrincipled", i_Roughness=0.62, i_Sheen_Weight=0.4)
    t.link(vary.outputs[2], p.inputs["Base Color"])
    t.link(bump.outputs["Normal"], p.inputs["Normal"])
    t.finish(t.mix(t.objattr("reveal"), t.transparent(), p.outputs[0]))
    return m


def mat_ground():
    m, t = new_mat("Ground")
    tc = t.n("ShaderNodeTexCoord").outputs["Object"]
    noise = t.n("ShaderNodeTexNoise", i_Scale=0.6, i_Detail=6.0)
    t.link(tc, noise.inputs["Vector"])
    cr = t.n("ShaderNodeValToRGB")
    cr.color_ramp.elements[0].color = (0.018, 0.018, 0.02, 1)
    cr.color_ramp.elements[1].color = (0.05, 0.05, 0.052, 1)
    t.link(noise.outputs["Fac"], cr.inputs["Fac"])
    p = t.n("ShaderNodeBsdfPrincipled", i_Roughness=0.55)
    t.link(cr.outputs["Color"], p.inputs["Base Color"])
    t.finish(t.mix(t.objattr("reveal"), t.transparent(), p.outputs[0]))
    return m


def mat_white_prop():
    m, t = new_mat("Goal_White")
    p = t.n("ShaderNodeBsdfPrincipled", i_Base_Color=(0.9, 0.9, 0.9, 1), i_Roughness=0.3)
    t.finish(t.mix(t.objattr("lit"), t.transparent(), p.outputs[0]))
    return m


def mat_point():
    m, t = new_mat("Focal_Point")
    t.finish(t.emission((0.6, 0.97, 1.0, 1.0), t.math("MULTIPLY", t.objattr("glow"), 120.0)))
    return m


def mat_volume():
    m, t = new_mat("Haze")
    v = t.n("ShaderNodeVolumePrincipled", i_Density=0.0007, i_Anisotropy=0.55,
            i_Color=(0.85, 0.9, 1.0, 1))
    t.finish(None, v.outputs[0])
    return m


M_CONCRETE = mat_concrete()
M_WIRE = mat_wire()
M_SEATS = mat_seats()
M_CROWD = mat_crowd()
M_FASCIA = mat_emit_prop("Fascia_LED", (0.55, 0.95, 1.0, 1), 2.5)
M_LAMPS = mat_emit_prop("Flood_Lamps", (1.0, 0.97, 0.9, 1), 60.0)
M_LED = mat_led_boards()
M_RAYS = mat_rays()
M_MARK = mat_markings()
M_GRASS = mat_grass()
M_GROUND = mat_ground()
M_GOAL = mat_white_prop()
M_POINT = mat_point()
M_HAZE = mat_volume()


# decorative glows are not light sources: keeps the light tree tiny and the
# volumetric haze fast. Only the focal point and the floodlight lamps emit light.
for _m in bpy.data.materials:
    if _m not in (M_POINT, M_LAMPS):
        _m.cycles.emission_sampling = "NONE"


def set_mat(ob, mat):
    ob.data.materials.clear()
    ob.data.materials.append(mat)


def make_wire(src, parent, name, thickness=0.05):
    w = bpy.data.objects.new(name, src.data.copy())
    coll("Wireframe").objects.link(w)
    set_mat(w, M_WIRE)
    mod = w.modifiers.new("Wire", "WIREFRAME")
    mod.thickness = thickness
    mod.use_even_offset = True
    mod.use_replace = True
    w.parent = parent
    prop(w, "reveal", 0.0)
    prop(w, "hmax", src["hmax"])
    prop(w, "wire_boost", 0.0)
    return w


# ----------------------------------------------------------------------------
# timing
# ----------------------------------------------------------------------------
def order_of(k):
    return min(k, NSEG - k)          # 0 at the focal stand, blooms both ways


T_RAY0, T_RAY_STEP = 45, 5
T_REVEAL0, T_REVEAL_STEP, T_REVEAL_DUR = 222, 2.4, 55
T_FLOOD0 = 318
T_CROWD0 = 362

# ----------------------------------------------------------------------------
# the bowl
# ----------------------------------------------------------------------------
SEG_LEN = PERIM / NSEG


def section_mesh(profile, stations, to_local, offset):
    verts, faces = [], []
    npf = len(profile)
    for s in stations:
        for d, z in profile:
            verts.append(to_local(W(s, d, z)) - offset)
    for j in range(len(stations) - 1):
        for p in range(npf):
            q = (p + 1) % npf
            faces.append((j * npf + p, j * npf + q, (j + 1) * npf + q, (j + 1) * npf + p))
    faces.append(tuple(range(npf))[::-1])
    last = (len(stations) - 1) * npf
    faces.append(tuple(range(last, last + npf)))
    return verts, faces


def row_length(s0, s1, d):
    pts = [W(s0 + (s1 - s0) * i / 12, d, 0) for i in range(13)]
    return sum((pts[i + 1] - pts[i]).length for i in range(12))


def unfold(ob, t0, dur, angle0):
    key(ob, "rotation_euler", t0 - 1, angle0, 0)
    for i in range(3):
        key(ob, "scale", t0 - 1, 0.001, i)
    for i in range(3):
        key(ob, "scale", t0 + int(dur * 0.35), 1.0, i)
    key(ob, "rotation_euler", t0 + int(dur * 0.62), math.radians(-5.0), 0)
    key(ob, "rotation_euler", t0 + int(dur * 0.82), math.radians(1.4), 0)
    key(ob, "rotation_euler", t0 + dur, 0.0, 0)


def reveal_keys(ob, t0, dur):
    key(ob, '["reveal"]', t0, 0.0)
    key(ob, '["reveal"]', t0 + dur, 1.0)


def wire_flash(ob, t0):
    key(ob, '["wire_boost"]', t0 - 1, 0.0)
    key(ob, '["wire_boost"]', t0 + 4, 1.0)
    key(ob, '["wire_boost"]', t0 + 26, 0.0)


SEG_INFO = []
total_seats = total_people = 0

for k in range(NSEG):
    o = order_of(k)
    s0 = k * SEG_LEN - SEG_LEN / 2
    s1 = s0 + SEG_LEN
    sm = (s0 + s1) / 2
    P0, n0, t0v = front(sm)
    psi = math.atan2(n0.y, n0.x) - math.pi / 2
    Rinv = Matrix.Rotation(-psi, 4, "Z")
    R3inv = Rinv.to_3x3()

    def to_local(w, P0=P0, Rinv=Rinv):
        return Rinv @ (w - P0)

    stations = [s0 + (s1 - s0) * j / (NST - 1) for j in range(NST)]
    t_ray = T_RAY0 + o * T_RAY_STEP
    t_rev = int(T_REVEAL0 + o * T_REVEAL_STEP)

    # --- lower tier ------------------------------------------------------
    v, f = section_mesh(PROFILE_LOW, stations, to_local, Vector((0, 0, 0)))
    low = mesh_obj(f"Tier_Low_{k:02d}", v, f, "Concrete")
    set_mat(low, M_CONCRETE)
    low.location = P0
    low.rotation_euler = (0, 0, psi)
    prop(low, "reveal")
    prop(low, "hmax", H_TOP)
    unfold(low, t_ray + 10, 34, math.radians(118))
    reveal_keys(low, t_rev, T_REVEAL_DUR)
    wl = make_wire(low, low, f"Wire_Low_{k:02d}")
    wire_flash(wl, t_ray + 10)
    reveal_keys(wl, t_rev, T_REVEAL_DUR)

    # --- upper tier (hinged at its front soffit edge) --------------------
    hinge_local = Vector((0, DU, ZF))
    v, f = section_mesh(PROFILE_UP, stations, to_local, hinge_local)
    up = mesh_obj(f"Tier_Up_{k:02d}", v, f, "Concrete")
    set_mat(up, M_CONCRETE)
    up.location = W(sm, DU, ZF)
    up.rotation_euler = (0, 0, psi)
    prop(up, "reveal")
    prop(up, "hmax", H_TOP)
    unfold(up, t_ray + 24, 34, math.radians(140))
    reveal_keys(up, t_rev + 6, T_REVEAL_DUR)
    wu = make_wire(up, up, f"Wire_Up_{k:02d}")
    wire_flash(wu, t_ray + 24)
    reveal_keys(wu, t_rev + 6, T_REVEAL_DUR)

    # --- rear core + column ------------------------------------------------
    v, f = section_mesh(PROFILE_CORE, stations, to_local, Vector((0, 0, 0)))
    dcol = D_LOW_END + 1.2
    add_box(v, f, Vector((0, dcol, soffit(dcol) / 2)), Vector((1, 0, 0)), Vector((0, 1, 0)), UP,
            0.35, 0.35, soffit(dcol) / 2)
    core = mesh_obj(f"Core_{k:02d}", v, f, "Concrete")
    set_mat(core, M_CONCRETE)
    core.location = P0
    core.rotation_euler = (0, 0, psi)
    prop(core, "reveal")
    prop(core, "hmax", H_TOP)
    key(core, "scale", t_ray + 14, 0.001, 2)
    key(core, "scale", t_ray + 40, 1.0, 2)
    reveal_keys(core, t_rev + 3, T_REVEAL_DUR)
    wc = make_wire(core, core, f"Wire_Core_{k:02d}")
    reveal_keys(wc, t_rev + 3, T_REVEAL_DUR)

    # --- fascia LED band on the upper tier front ------------------------
    v, f = [], []
    for j, s in enumerate(stations):
        for z in (HU0 + 0.15, HU0 + 0.6):
            v.append(to_local(W(s, DU - 0.04, z)) - hinge_local)
    for j in range(NST - 1):
        f.append((2 * j, 2 * j + 2, 2 * j + 3, 2 * j + 1))
    fas = mesh_obj(f"Fascia_{k:02d}", v, f, "Lights")
    set_mat(fas, M_FASCIA)
    fas.parent = up
    prop(fas, "lit")
    t_fas = int(T_FLOOD0 + 40 + o * 0.8)
    ramp(fas, '["lit"]', t_fas, t_fas + 6, 0.0, 1.0)

    # --- perimeter LED advertising boards --------------------------------
    v, f = [], []
    for j, s in enumerate(stations):
        for z in (0.0, 0.95):
            v.append(W(s, -1.6, z))
    for j in range(NST - 1):
        f.append((2 * j, 2 * j + 2, 2 * j + 3, 2 * j + 1))
    led = mesh_obj(f"LED_Board_{k:02d}", v, f, "Lights")
    set_mat(led, M_LED)
    prop(led, "lit")
    prop(led, "reveal")
    ramp(led, '["reveal"]', t_rev, t_rev + 10, 0.0, 1.0)
    t_led = int(T_FLOOD0 + 30 + o * 0.7)
    ramp(led, '["lit"]', t_led, t_led + 5, 0.0, 1.0)

    # --- seats + crowd (built per tier, in that tier's local frame) ------
    for tier_ob, tier_name, hinge in ((low, "low", Vector((0, 0, 0))), (up, "up", hinge_local)):
        sv, sf = [], []
        cv, cf = [], []
        c_rnd, c_col, c_part = [], [], []
        rows = [(d, h, i) for (d, h, tn, i) in ROWS if tn == tier_name]
        tread = T1 if tier_name == "low" else T2
        for d_eye, h, i in rows:
            d_front = d_eye - 0.5
            n_seats = max(1, int(row_length(s0, s1, d_front + 0.4) / 0.52))
            for q in range(n_seats):
                s = s0 + (s1 - s0) * (q + 0.5) / n_seats
                _, nn, tt = front(s)
                ex = R3inv @ tt
                ey = R3inv @ nn
                base = to_local(W(s, d_front, h)) - hinge
                add_box(sv, sf, base + ey * 0.40 + UP * 0.42, ex, ey, UP, 0.21, 0.2, 0.035)
                add_box(sv, sf, base + ey * 0.62 + UP * 0.68, ex, ey, UP, 0.21, 0.03, 0.24)
                total_seats += 1
                if random.random() < 0.86:
                    rr, cc = random.random(), random.random()
                    jitter = ex * random.uniform(-0.04, 0.04)
                    standing = random.random() < 0.07
                    lift = 0.38 if standing else 0.0
                    sh = random.uniform(0.92, 1.08)
                    nb = len(cv)
                    add_box(cv, cf, base + jitter + ey * 0.5 + UP * (0.76 + lift), ex, ey, UP,
                            0.2 * sh, 0.13, 0.30 * sh)
                    c_part += [0.0] * (len(cv) - nb)
                    nb = len(cv)
                    add_box(cv, cf, base + jitter + ey * 0.47 + UP * (1.17 + lift) * sh, ex, ey, UP,
                            0.095, 0.105, 0.115)
                    c_part += [1.0] * (len(cv) - nb)
                    if random.random() < 0.06:      # an arm up
                        nb = len(cv)
                        add_box(cv, cf, base + jitter + ex * 0.17 + ey * 0.47 + UP * (1.45 + lift),
                                ex, ey, UP, 0.05, 0.05, 0.25)
                        c_part += [0.0] * (len(cv) - nb)
                    c_rnd += [rr] * (len(cv) - len(c_rnd))
                    c_col += [cc] * (len(cv) - len(c_col))
                    total_people += 1
        so = mesh_obj(f"Seats_{tier_name}_{k:02d}", sv, sf, "Seating")
        set_mat(so, M_SEATS)
        so.parent = tier_ob
        prop(so, "reveal")
        prop(so, "hmax", H_TOP)
        reveal_keys(so, t_rev + (10 if tier_name == "low" else 16), T_REVEAL_DUR)
        co = mesh_obj(f"Crowd_{tier_name}_{k:02d}", cv, cf, "Crowd",
                      attrs={"rnd": c_rnd, "col": c_col, "part": c_part})
        set_mat(co, M_CROWD)
        co.parent = tier_ob
        prop(co, "crowd")
        t_c = int(T_CROWD0 + o * 1.1)
        key(co, '["crowd"]', t_c, 0.0)
        key(co, '["crowd"]', t_c + 60, 1.0)

    # --- sightline rays: focal point on the touchline -> every eye -----
    focal = W(sm, 0, 0)
    focal = Vector((max(-HL, min(HL, focal.x)), max(-HW, min(HW, focal.y)), 0.15))
    cu = bpy.data.curves.new(f"Rays_{k:02d}", "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = 0.022 if k else 0.016
    cu.bevel_resolution = 1
    cu.bevel_factor_mapping_end = "SPLINE"
    for d_eye, h, tn, i in ROWS:
        sp = cu.splines.new("POLY")
        sp.points.add(1)
        e = W(sm, d_eye, h + EYE)
        sp.points[0].co = (*focal, 1)
        sp.points[1].co = (*e, 1)
    rays = bpy.data.objects.new(f"Rays_{k:02d}", cu)
    coll("Sightlines").objects.link(rays)
    cu.materials.append(M_RAYS)
    prop(rays, "ray")
    key(cu, "bevel_factor_end", t_ray, 0.0)
    key(cu, "bevel_factor_end", t_ray + 14, 1.0)
    key(rays, '["ray"]', t_ray - 1, 0.0)
    key(rays, '["ray"]', t_ray + 1, 1.6)
    key(rays, '["ray"]', t_ray + 30, 1.0)
    key(rays, '["ray"]', t_ray + 66, 0.0)

    SEG_INFO.append((k, o, sm))

print(f"[sightlines] {NSEG} petals, {total_seats} seats, {total_people} spectators")

# ----------------------------------------------------------------------------
# pitch
# ----------------------------------------------------------------------------
def poly_circle(cx, cy, r, a0, a1, n):
    return [(cx + r * math.cos(a0 + (a1 - a0) * i / n), cy + r * math.sin(a0 + (a1 - a0) * i / n))
            for i in range(n + 1)]


lines = []
# start every line at the focal point side so the drawing radiates from it
lines.append([(0, -HW), (HL, -HW), (HL, HW), (0, HW)])
lines.append([(0, -HW), (-HL, -HW), (-HL, HW), (0, HW)])
lines.append([(0, -HW), (0, HW)])
lines.append(poly_circle(0, 0, 9.15, -math.pi / 2, 3 * math.pi / 2, 96))
lines.append(poly_circle(0, 0, 0.16, 0, 2 * math.pi, 12))
for sgn in (1, -1):
    gx = sgn * HL
    lines.append([(gx, -20.16), (gx - sgn * 16.5, -20.16), (gx - sgn * 16.5, 20.16), (gx, 20.16)])
    lines.append([(gx, -9.16), (gx - sgn * 5.5, -9.16), (gx - sgn * 5.5, 9.16), (gx, 9.16)])
    px = gx - sgn * 11.0
    lines.append(poly_circle(px, 0, 0.12, 0, 2 * math.pi, 10))
    a = math.acos(5.5 / 9.15)
    base = math.pi if sgn > 0 else 0.0
    lines.append(poly_circle(px, 0, 9.15, base - a, base + a, 32))
    for sy in (1, -1):
        a0 = math.atan2(-sy, -sgn)
        lines.append(poly_circle(gx, sy * HW, 1.0, a0 - math.pi / 4, a0 + math.pi / 4, 10))

cu = bpy.data.curves.new("Markings", "CURVE")
cu.dimensions = "3D"
cu.bevel_depth = 0.075
cu.bevel_resolution = 1
cu.bevel_factor_mapping_end = "SPLINE"
for ln in lines:
    sp = cu.splines.new("POLY")
    sp.points.add(len(ln) - 1)
    for i, (x, y) in enumerate(ln):
        sp.points[i].co = (x, y, 0.03, 1)
marks = bpy.data.objects.new("Markings", cu)
coll("Pitch").objects.link(marks)
cu.materials.append(M_MARK)
prop(marks, "lit")
key(cu, "bevel_factor_end", 26, 0.0)
key(cu, "bevel_factor_end", 118, 1.0)
ramp(marks, '["lit"]', T_FLOOD0 + 4, T_FLOOD0 + 34, 0.0, 1.0)

# grass
gv = [(-HL - 4, -HW - 4, 0), (HL + 4, -HW - 4, 0), (HL + 4, HW + 4, 0), (-HL - 4, HW + 4, 0)]
grass = mesh_obj("Grass", gv, [(0, 1, 2, 3)], "Pitch")
set_mat(grass, M_GRASS)
prop(grass, "reveal")
ramp(grass, '["reveal"]', T_FLOOD0 - 10, T_FLOOD0 + 30, 0.0, 1.0)

# ground disc
gv, gf = [(0, 0, -0.03)], []
for i in range(96):
    a = 2 * math.pi * i / 96
    gv.append((420 * math.cos(a), 420 * math.sin(a), -0.03))
for i in range(96):
    gf.append((0, 1 + i, 1 + (i + 1) % 96))
ground = mesh_obj("Ground", gv, gf, "Pitch")
set_mat(ground, M_GROUND)
prop(ground, "reveal")
ramp(ground, '["reveal"]', T_REVEAL0 + 40, T_REVEAL0 + 90, 0.0, 1.0)

# goals
gcu = bpy.data.curves.new("Goals", "CURVE")
gcu.dimensions = "3D"
gcu.bevel_depth = 0.06
gcu.bevel_resolution = 2
for sgn in (1, -1):
    gx = sgn * HL
    for path in ([(gx, -3.66, 0), (gx, -3.66, 2.44), (gx, 3.66, 2.44), (gx, 3.66, 0)],
                 [(gx, -3.66, 2.44), (gx + sgn * 1.2, -3.66, 2.1), (gx + sgn * 2.0, -3.66, 0),
                  (gx + sgn * 2.0, 3.66, 0), (gx + sgn * 1.2, 3.66, 2.1), (gx, 3.66, 2.44)],
                 [(gx + sgn * 1.2, -3.66, 2.1), (gx + sgn * 1.2, 3.66, 2.1)]):
        sp = gcu.splines.new("POLY")
        sp.points.add(len(path) - 1)
        for i, p in enumerate(path):
            sp.points[i].co = (*p, 1)
goals = bpy.data.objects.new("Goals", gcu)
coll("Pitch").objects.link(goals)
gcu.materials.append(M_GOAL)
prop(goals, "lit")
ramp(goals, '["lit"]', T_FLOOD0 + 6, T_FLOOD0 + 20, 0.0, 1.0)

# ----------------------------------------------------------------------------
# the focal point
# ----------------------------------------------------------------------------
FOCAL = Vector((0, -HW, 0.15))
bm = bmesh.new()
bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=12, radius=0.11)
me = bpy.data.meshes.new("Focal_Point")
bm.to_mesh(me)
bm.free()
point = bpy.data.objects.new("Focal_Point", me)
coll("Sightlines").objects.link(point)
point.location = FOCAL
set_mat(point, M_POINT)
prop(point, "glow")
for f, v in ((1, 0.0), (14, 1.4), (22, 0.8), (34, 1.15), (44, 0.9), (70, 1.0),
             (T_FLOOD0 + 10, 1.0), (T_FLOOD0 + 40, 0.0)):
    key(point, '["glow"]', f, v)

pl = bpy.data.lights.new("Focal_Light", "POINT")
pl.color = (0.45, 0.92, 1.0)
pl.shadow_soft_size = 0.05
plo = bpy.data.objects.new("Focal_Light", pl)
coll("Sightlines").objects.link(plo)
plo.location = FOCAL + Vector((0, 0, 0.05))
for f, v in ((1, 0.0), (14, 260.0), (22, 140.0), (34, 200.0), (70, 170.0),
             (T_FLOOD0 + 10, 170.0), (T_FLOOD0 + 40, 0.0)):
    key(pl, "energy", f, v)

# ----------------------------------------------------------------------------
# floodlight masts
# ----------------------------------------------------------------------------
MAST_H = 50.0
mast_lights = []
for m_i, (sx, sy) in enumerate(((-1, -1), (1, -1), (1, 1), (-1, 1))):
    cxy = Vector((sx * AA, sy * BB, 0))
    dirv = Vector((sx, sy, 0)).normalized()
    base = cxy + dirv * (RC + D_UP_END + 9.0)
    psi = math.atan2(dirv.y, dirv.x) - math.pi / 2
    Rinv = Matrix.Rotation(-psi, 4, "Z").to_3x3()
    v, f = [], []
    nseg = 12
    for ring, (z, r) in enumerate(((0, 1.6), (MAST_H, 0.75))):
        for i in range(nseg):
            a = 2 * math.pi * i / nseg
            v.append(Vector((r * math.cos(a), r * math.sin(a), z)))
    for i in range(nseg):
        f.append((i, (i + 1) % nseg, nseg + (i + 1) % nseg, nseg + i))
    f.append(tuple(range(nseg, 2 * nseg)))
    # headframe, tilted toward the pitch (local -Y is inward)
    tilt = Matrix.Rotation(math.radians(22), 3, "X")
    hc = Vector((0, -0.8, MAST_H + 3.0))
    add_box(v, f, hc, tilt @ Vector((1, 0, 0)), tilt @ Vector((0, 1, 0)), tilt @ Vector((0, 0, 1)),
            7.0, 0.35, 3.6)
    mast = mesh_obj(f"Mast_{m_i}", v, f, "Floodlights")
    set_mat(mast, M_CONCRETE)
    mast.location = base
    mast.rotation_euler = (0, 0, psi)
    prop(mast, "reveal")
    prop(mast, "hmax", MAST_H + 8)
    t_m = 196 + m_i * 8
    key(mast, "scale", t_m, 0.001, 2)
    key(mast, "scale", t_m + 46, 1.0, 2)
    reveal_keys(mast, 262 + m_i * 6, 55)
    wm = make_wire(mast, mast, f"Wire_Mast_{m_i}", 0.08)
    reveal_keys(wm, 262 + m_i * 6, 55)

    # lamp grid
    lv, lf = [], []
    for row in range(4):
        for col in range(10):
            c = hc + tilt @ Vector((-6.3 + col * 1.4, -0.42, -2.7 + row * 1.8))
            add_box(lv, lf, c, tilt @ Vector((1, 0, 0)), tilt @ Vector((0, 1, 0)),
                    tilt @ Vector((0, 0, 1)), 0.5, 0.06, 0.5)
    lamps = mesh_obj(f"Lamps_{m_i}", lv, lf, "Floodlights")
    set_mat(lamps, M_LAMPS)
    lamps.parent = mast
    prop(lamps, "lit")

    # spot lights aimed across the pitch
    head_w = base + Matrix.Rotation(psi, 3, "Z") @ hc
    targets = [Vector((sx * 25, sy * 12, 0)), Vector((-sx * 10, sy * 5, 0)),
               Vector((sx * 5, -sy * 20, 0)), Vector((sx * 40, -sy * 6, 0))]
    for j, tgt in enumerate(targets):
        sl = bpy.data.lights.new(f"Flood_{m_i}_{j}", "SPOT")
        sl.spot_size = math.radians(62)
        sl.spot_blend = 0.45
        sl.shadow_soft_size = 1.2
        sl.color = (1.0, 0.96, 0.9)
        slo = bpy.data.objects.new(f"Flood_{m_i}_{j}", sl)
        coll("Floodlights").objects.link(slo)
        slo.location = head_w + Vector(((j - 1.5) * 2.5, 0, 0))
        slo.rotation_mode = "QUATERNION"
        slo.rotation_quaternion = Vector((0, 0, -1)).rotation_difference((tgt - slo.location).normalized())
        mast_lights.append((sl, m_i))

    # ignition with flicker
    t_on = T_FLOOD0 + m_i * 9
    interp("LINEAR")
    for df, val in ((0, 0.0), (2, 0.7), (4, 0.08), (6, 0.95), (8, 0.35), (11, 1.0)):
        key(lamps, '["lit"]', t_on + df, val)
    for sl, mi in mast_lights:
        if mi != m_i:
            continue
        for df, val in ((0, 0.0), (2, 0.7), (4, 0.08), (6, 0.95), (8, 0.35), (11, 1.0)):
            key(sl, "energy", t_on + df, val * 85000.0)
    interp("BEZIER")

# ----------------------------------------------------------------------------
# volumetric haze
# ----------------------------------------------------------------------------
bm = bmesh.new()
bmesh.ops.create_cube(bm, size=1.0)
me = bpy.data.meshes.new("Haze")
bm.to_mesh(me)
bm.free()
haze = bpy.data.objects.new("Haze", me)
coll("Atmosphere").objects.link(haze)
haze.scale = (330, 330, 140)
haze.location = (0, 0, 69)
set_mat(haze, M_HAZE)
haze.visible_shadow = False

# ----------------------------------------------------------------------------
# world: black void
# ----------------------------------------------------------------------------
world = bpy.data.worlds.new("Void")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes.get("Background")
bg.inputs["Color"].default_value = (0, 0, 0, 1)
bg.inputs["Strength"].default_value = 0.0

# ----------------------------------------------------------------------------
# camera: slow orbit, smooth Catmull-Rom through key poses
# ----------------------------------------------------------------------------
cam_data = bpy.data.cameras.new("Camera")
cam_data.sensor_width = 36
cam_data.clip_start = 0.05
cam_data.clip_end = 2000
cam = bpy.data.objects.new("Camera", cam_data)
coll("Camera").objects.link(cam)
scene.camera = cam
target = bpy.data.objects.new("Cam_Target", None)
coll("Camera").objects.link(target)
tc = cam.constraints.new("TRACK_TO")
tc.target = target
tc.track_axis = "TRACK_NEGATIVE_Z"
tc.up_axis = "UP_Y"

# (frame, azimuth deg, radius, height, target xyz, lens)
CAM_KEYS = [
    (1,   -100.0, 28.9, 0.85, (0.0, -34.6, 0.9), 24),
    (60,  -110.0, 25.8, 2.6,  (0.0, -36.5, 3.2), 24),
    (135, -148.0, 31.0, 12.5, (0.0, -39.0, 9.0), 24),
    (215, -196.0, 62.0, 34.0, (0.0, -10.0, 8.0), 26),
    (305, -238.0, 118.0, 66.0, (0.0, 0.0, 4.0), 28),
    (400, -268.0, 145.0, 76.0, (0.0, 0.0, 0.0), 30),
    (480, -296.0, 165.0, 82.0, (0.0, 4.0, 0.0), 32),
]


def hermite(keys, f, idx):
    fs = [k[0] for k in keys]
    if f <= fs[0]:
        return keys[0][idx] if not isinstance(keys[0][idx], tuple) else keys[0][idx]
    if f >= fs[-1]:
        return keys[-1][idx]
    i = max(j for j in range(len(fs) - 1) if fs[j] <= f)

    def val(j):
        return keys[j][idx]

    def tangent(j):
        if j == 0 or j == len(fs) - 1:
            return 0.0 * (val(j) if not isinstance(val(j), tuple) else 0)
        return (val(j + 1) - val(j - 1)) / (fs[j + 1] - fs[j - 1])

    h = fs[i + 1] - fs[i]
    u = (f - fs[i]) / h
    h00, h10 = 2 * u ** 3 - 3 * u ** 2 + 1, u ** 3 - 2 * u ** 2 + u
    h01, h11 = -2 * u ** 3 + 3 * u ** 2, u ** 3 - u ** 2
    return h00 * val(i) + h10 * h * tangent(i) + h01 * val(i + 1) + h11 * h * tangent(i + 1)


def split_keys(keys):
    out = []
    for f, az, r, h, tg, lens in keys:
        out.append((f, az, r, h, tg[0], tg[1], tg[2], lens))
    return out


CK = split_keys(CAM_KEYS)
interp("LINEAR")
for f in range(1, F_END + 1):
    az = math.radians(hermite(CK, f, 1))
    r = hermite(CK, f, 2)
    h = hermite(CK, f, 3)
    cam.location = (r * math.cos(az), r * math.sin(az), h)
    cam.keyframe_insert("location", frame=f)
    target.location = (hermite(CK, f, 4), hermite(CK, f, 5), hermite(CK, f, 6))
    target.keyframe_insert("location", frame=f)
    cam_data.lens = hermite(CK, f, 7)
    cam_data.keyframe_insert("lens", frame=f)
interp("BEZIER")

# ----------------------------------------------------------------------------
# render settings
# ----------------------------------------------------------------------------
rx, ry = (int(x) for x in RES.lower().split("x"))
r = scene.render
r.engine = "CYCLES"
r.resolution_x, r.resolution_y = rx, ry
r.resolution_percentage = 100
r.filepath = OUT
r.image_settings.file_format = "PNG"
r.image_settings.color_mode = "RGB"
r.use_motion_blur = not PREVIEW
r.motion_blur_shutter = 0.5
cy = scene.cycles
cy.device = "CPU"
cy.samples = SAMPLES
cy.use_adaptive_sampling = True
cy.adaptive_threshold = 0.02 if PREVIEW else 0.008
cy.use_denoising = True
cy.denoiser = "OPENIMAGEDENOISE"
cy.max_bounces = 6
cy.diffuse_bounces = 2 if PREVIEW else 3
cy.glossy_bounces = 2 if PREVIEW else 3
cy.transmission_bounces = 2
cy.volume_bounces = 0
cy.transparent_max_bounces = 24
cy.caustics_reflective = False
cy.caustics_refractive = False
cy.volume_step_rate = 6.0 if PREVIEW else 1.5
cy.volume_max_steps = 256 if PREVIEW else 1024
cy.blur_glossy = 1.0
cy.sample_clamp_indirect = 8.0
scene.view_settings.view_transform = "AgX"
for look in ("AgX - Punchy", "Punchy", "AgX - High Contrast"):
    try:
        scene.view_settings.look = look
        break
    except TypeError:
        pass
scene.view_settings.exposure = 0.4

# bloom in the compositor (Blender 5 node-group compositor)
try:
    ng = bpy.data.node_groups.new("Bloom", "CompositorNodeTree")
    ng.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    rl = ng.nodes.new("CompositorNodeRLayers")
    gl = ng.nodes.new("CompositorNodeGlare")
    gl.inputs["Type"].default_value = "Bloom"
    gl.inputs["Quality"].default_value = "High"
    gl.inputs["Threshold"].default_value = 0.9
    gl.inputs["Strength"].default_value = 0.55
    gl.inputs["Size"].default_value = 0.7
    out = ng.nodes.new("NodeGroupOutput")
    ng.links.new(rl.outputs["Image"], gl.inputs["Image"])
    ng.links.new(gl.outputs["Image"], out.inputs[0])
    scene.compositing_node_group = ng
    r.use_compositing = True
except Exception as exc:          # older Blender: classic compositor
    print("[sightlines] bloom setup skipped:", exc)

if SAVE:
    bpy.ops.wm.save_as_mainfile(filepath=bpy.path.abspath(SAVE))
    print("[sightlines] saved", SAVE)

if DO_RENDER:
    a, b = (int(x) for x in FRAMES.split("-"))
    scene.frame_step = STEP
    scene.frame_start, scene.frame_end = a, b
    bpy.ops.render.render(animation=True)
