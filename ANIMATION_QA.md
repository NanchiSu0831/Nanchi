# Animation continuity QA

## Purpose

This checklist protects the deterministic SVG product film from visual disconnects. It is not a physics simulation: it verifies that every illustrated mechanical relationship either remains attached or is deliberately shown as an approach/release operation.

## State vocabulary

| State | Visual requirement |
| --- | --- |
| `approaching` | The two interfaces remain visibly separate and converge monotonically toward the documented anchor. |
| `captured` | The magnetic/alignment layer may be visible; the target is centered on the receiving anchor. |
| `locked` | Mechanical centres coincide; only the common parent transform may move the connected assembly. |
| `released` | The release state is explicit, the detached assembly travels as one subtree, and the former carrier remains stationary. |
| `calibrating` | The assembly stays locked while coordinate, mass, inertia, or skill feedback is presented. |

## Required review frames

Check `0%`, `25%`, `50%`, `75%`, `100%`, plus every beat that enters `captured`, `locked`, or `released`. Review the scene in its normal camera framing and in the underlying SVG coordinate space when a close-up makes an apparent gap ambiguous.

## Connection matrix

| Chapter | Critical relationship | Allowed separation | Must be locked from |
| --- | --- | --- | --- |
| 第一代／智能接口 | wrist → hand/tool | 10–38% | 59% |
| 第一代／工具生态 | wrist → gripper; wrist → dexterous hand | gripper may travel to rack; hand approaches 50–66% | gripper at 0–35%; hand 66% |
| 第一代／整臂迁移 | shoulder → upper link → elbow → forearm → wrist → hand | shoulder only, 28–75%; the detached arm remains one subtree | wrist chain always; mobile shoulder 84% |
| 第一代／智能调度 | Arm-A → Hand-A; Arm-B → Tool-B | never | entire chapter |
| 第二代／轻量飞行接口 | carrier → light tool | 16–36% | 54% |
| 第二代／飞臂协同 | drone → aerial interface → lightweight arm → gripper | arm approach 16–30% | 30% |
| 第二代／高处检查与轻量抓取 | drone → aerial tool | never after scene start | entire chapter |
| 第三代／上肢模块化 | torso shoulder → upper limb → wrist → hand | 14–32% | 52% |
| 第三代／腿部与承载接口 | pelvis hip → leg → ankle → foot | 14–32% | 53% |
| 第三代／全身模型与动态平衡 | torso → head / arms / legs | 12–34% | 54% |

## Regression acceptance

1. Once a relationship is `locked`, both sides must share the same transformed anchor; a later carrier move may only be applied to their common parent group.
2. A rotating distal segment must rotate around its proximal joint centre, never around the visual wrist or end effector unless that is the documented joint.
3. Status rings, capture fields, and issue hotspots must reference the receiving anchor, not an independently animated child.
4. Director mode, manual timeline jumps, reduced-motion, and Presentation Mode must reproduce the same connected frame for the same timeline value.
5. New scene work must add its relationship to this matrix before it adds motion.

## Milestone G review log

- Baseline created: attachment intervals were defined before transform changes.
- Repaired: arm-migration wrist pivot and carrier endpoint, aerial-arm parentage, aerial-inspection tool parentage, upper-limb docking, and full-body final docking.
- Reviewed locally: all ten chapter selections; priority issue frames at 62%, 70%, 78%, 82%, and 93%; first-generation director entry and manual exit; 1440, 1024, 768, and 390 px layouts.
