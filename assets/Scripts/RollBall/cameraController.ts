import { _decorator, Component, Node, Vec3 } from "cc";
const { ccclass, property } = _decorator;

@ccclass("cameraController")
export class cameraController extends Component {
    @property(Node)
    target: Node = null;
    private posDelta: Vec3 = Vec3.ZERO;
    start() {
        // 获取相机与球的初始位置差

        this.posDelta = this.node.position.subtract(this.target.position).clone();
        console.log(this.posDelta);
    }

    // 让镜头比小球慢一些
    lateUpdate(deltaTime: number) {
        // console.log(this.posDelta);
        this.node.position = this.target.position.add(this.posDelta);
    }
}
