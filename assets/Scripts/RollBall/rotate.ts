import { _decorator, Component, Node,Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('rotate')
export class rotate extends Component {
    @property
    private rotateAngle = 90
    start() {

    }

    update(deltaTime: number) {
        const eulerAngles = this.node.eulerAngles
        this.node.eulerAngles = new Vec3(eulerAngles.x, eulerAngles.y + this.rotateAngle*deltaTime, eulerAngles.z)
    }
}

