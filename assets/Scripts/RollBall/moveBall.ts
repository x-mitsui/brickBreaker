import {
    _decorator,
    Component,
    Node,
    input,
    Input,
    Vec3,
    Prefab,
    physics,
    Vec2,
    EventKeyboard,
    KeyCode,
    ITriggerEvent,
    Collider
} from "cc";
import { rotate } from "./rotate";
const { ccclass, property } = _decorator;
const { RigidBody } = physics;

@ccclass("moveBall")
export class moveBall extends Component {
    @property
    force = 500;
    moveDelta: Vec2 = new Vec2(0, 0);
    collider: physics.Collider = null;

    onLoad() {
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.on(Input.EventType.KEY_UP, this.onKeyUp, this);
        input.on(Input.EventType.KEY_PRESSING, this.onKeyPressing, this);
    }
    start() {
        this.collider = this.node.getComponent(Collider);
        if (!this.collider) {
            console.error("moveBall 节点上没有添加物理碰撞组件");
        }
        // 监听碰撞事件
        this.collider.on("onTriggerEnter", this.onTriggerEnter, this);
        this.collider.on("onTriggerExit", this.onTriggerExit, this);
    }

    onDestroy() {
        input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.off(Input.EventType.KEY_UP, this.onKeyUp, this);
    }

    onTriggerEnter(event: ITriggerEvent) {
        console.log(event.otherCollider.getComponent(rotate));
        if (event.otherCollider.getComponent(rotate)) {
            event.otherCollider.getComponent(rotate).node.destroy();
        }
    }

    onTriggerExit(event: ITriggerEvent) {
        // if (event.otherCollider.node.name === "Bobus") {
        //     console.log("从墙离开");
        // }
    }

    onKeyDown(event: EventKeyboard) {
        if (event.keyCode === KeyCode.KEY_A) {
            this.moveDelta.x = -1;
        } else if (event.keyCode === KeyCode.KEY_D) {
            this.moveDelta.x = 1;
        } else if (event.keyCode === KeyCode.KEY_W) {
            this.moveDelta.y = 1;
        } else if (event.keyCode === KeyCode.KEY_S) {
            this.moveDelta.y = -1;
        }
    }

    onKeyPressing(event: EventKeyboard) {}
    onKeyUp(event: EventKeyboard) {}

    update(delta: number) {
        let rigidBody = this.node.getComponent(RigidBody);
        rigidBody.applyForce(
            new Vec3(this.moveDelta.y, 0, this.moveDelta.x).multiplyScalar(this.force * delta)
        );
    }
}
