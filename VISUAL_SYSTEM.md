# Modular Intelligence Visual System

## 1. Purpose and scope

This document governs the inline-SVG product-film language used by all three product generations. It keeps the ten deterministic chapter timelines readable on desktop, mobile, and 16:9 presentation output without implying unsupported hardware capability.

## 2. Canvas and framing

- Source coordinate system: `940 × 540`.
- Manual-mode safe area: `x 52–888`, `y 78–438`; the lower area is reserved for the timeline and the upper-right corner for the status capsule.
- Presentation-mode safe area: `x 40–900`, `y 54–486`; navigation and manual controls are hidden, while the title, chapter kicker, and technical status remain visible.
- Keep all essential labels above 11 px in source coordinates. Text outside the safe area is supporting texture only.
- A scene must establish subject, carrier, and task boundary before using a technical close-up.

## 3. Robot proportions

- One full modular arm uses a shoulder outer radius of roughly `36–43`, elbow `24–28`, and wrist/tool interface `18–23`.
- A dexterous hand may be scaled for staging, but its palm-to-wrist relationship must remain visibly smaller than the shoulder interface.
- Torso, head, and leg modules use the same shell corner radius, line weight, sensor window, cable-guide, and bolt language as the arm.
- Full-body scenes must keep head, feet, and support domain inside the presentation safe area at completion.

## 4. Interface hierarchy

| Tier | Usage | Visual rule |
|---|---|---|
| Tool | Wrist, hand, gripper, camera | compact lock ring, three contact indicators, alignment key |
| Aerial | certified light tool | tool-scale ring with amber lightweight perimeter and mass/power labels |
| Load | shoulder, hip, carrier | larger bearing ring, paired lock tabs, denser hardware and green load marker |
| Future | unimplemented carrier | muted dashed outline only; no active lock or success state |

Magnetic fields only indicate capture and alignment. Mechanical rings, keys, and paired locks indicate carrying load and remain visually distinct from data links.

## 5. Mechanical construction language

- **Shells:** restrained metal panels with a highlight edge and internal seam.
- **Joints:** outer gear/bearing ring, inner encoder ring, motor/reducer housing, bolt pattern, and protected cable path.
- **Wrist:** compact rotation stack, contact ring, alignment key, and lock tabs.
- **Hands:** palm shell, thumb base, visible MCP/PIP/DIP logic, and tactile fingertips.
- **Legs:** load-bearing hip ring, knee encoder housing, ankle articulation, and foot-load strip.
- **Depth:** use contact shadows, recesses, and foreground/midground/background groups instead of glows.

## 6. Material, depth, and information hierarchy

- Background environment is low contrast and may dim during a technical close-up.
- Midground carrier and robot components keep full contrast.
- Foreground interface, task object, or router card remains the focal layer.
- Data links are cyan dashed lines; physical cables are solid neutral paths; danger is rose dashed; selection is amber dashed.
- Avoid using more than one large information card in the focal zone at a time.

## 7. State and information channels

| Channel | Color / line | Meaning |
|---|---|---|
| Power | amber solid | precharge, power admission, energy budget |
| Data | cyan dashed | real-time data, model transfer, routing |
| Safety | green solid | lock confirmed, safety permission, support validity |
| ID | violet dotted | identity, certification, combination approval |
| Calibration | blue segmented | TCP, frame, mass, inertia, or sensor calibration |

All active state changes need a readable label plus a non-color cue such as line pattern, lock icon, or text.

## 8. Product maturity language

- **Current product:** full contrast, solid hardware, active status channels.
- **Future compatible carrier:** muted dashed outline and `FUTURE` label only.
- **R&D / Offline:** muted device card with explicit text; it cannot receive an active task packet.
- **Long-term humanoid:** complete system view, but no unsupported real-world performance claim.

## 9. Virtual camera rules

- Camera state is a deterministic function of chapter ID and timeline progress.
- Every chapter provides an establishing shot, action shot, technical close-up, and completion shot.
- The camera moves one outer SVG layer only, never individual mechanical transforms.
- Hotspot rings share that outer layer, so issue jumps remain spatially accurate.
- Reduced-motion preserves the same framing states while removing oscillatory rotation and pulse effects.

## 9.1 Kinematic continuity

- Every illustrated connection is classified as `approaching`, `captured`, `locked`, `released`, or `calibrating` in `ANIMATION_QA.md`.
- A locked component must be a descendant of the same carrier/arm transform, or it must derive its position from the same named anchor. Independent offsets are only permitted during an explicitly documented approach or release.
- A distal link pivots around its proximal joint centre. Wrist, hand, gripper, and payload groups inherit that joint chain rather than estimating a second screen position.
- Load-bearing shoulder and hip anchors remain the root of an entire detached limb during carrier transfer. The destination carrier may move independently only until capture; after lock it becomes the common parent reference.
- Camera movement never substitutes for a mechanical transform and must not mask a gap at a locked interface.

## 10. Presentation Mode

- Uses a fixed 16:9 container with title, chapter kicker, and essential technical status retained.
- Hides page navigation, issue cards, timeline, and routine controls.
- Entering output mode starts the first-generation director sequence; `Escape` or the output button exits safely.
- The implementation remains GitHub Pages compatible and does not depend on browser automation or an export service.

## 11. Visual QA checklist

1. No essential object or label crosses the scene safe area.
2. Shoulder/load interfaces are visibly larger than wrist/tool interfaces.
3. Current, future, and offline nodes are visually distinguishable without relying on color alone.
4. Every technical close-up has one dominant focal object.
5. Hotspot ring follows camera framing at its documented issue time.
6. 1440, 1024, 768, and 390 px layouts remain operable.
7. Reduced-motion and light theme retain contrast and meaning.
8. Review the required continuity frames in `ANIMATION_QA.md`; no locked interface may visibly separate.
