import { _decorator, Component, Node, input, Input,Vec3,Prefab,physics} from 'cc';
const { ccclass, property } = _decorator;
const { RigidBody } = physics;
@ccclass('attacker')
export class attacker extends Component {
    private isTouchStart = false
    @property(Prefab)
    private bullet:Prefab = null
    @property(Node)
    private bulletParent:Node = null
    @property
    private bulletVeolocity = 100
    private isTouching = false

    @property
    private bulletRate = 1 // 子弹生产的频率

    private timer = 0

    onLoad() {
        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
        input.on(Input.EventType.TOUCH_MOVE, this.onTouchMove, this);
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
        input.on(Input.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }

    onDestroy() {
        input.off(Input.EventType.TOUCH_START, this.onTouchStart, this);
        input.off(Input.EventType.TOUCH_MOVE, this.onTouchMove, this);
        input.off(Input.EventType.TOUCH_END, this.onTouchEnd, this);
        input.off(Input.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }

    onTouchStart(event: EventTouch) {
        this.isTouching = true
    }

    onTouchMove(event: EventTouch) {
        this.isTouching = true
        const pos = this.node.position
        this.node.setPosition(pos.x+event.getDeltaX(), pos.y+event.getDeltaY(), pos.z)
    }

    onTouchEnd(event: EventTouch) {
        this.isTouching=false
    }

    onTouchCancel(event: EventTouch) {
        this.isTouching=false
    }

    fire(){
        const bulletClone = cc.instantiate(this.bullet)
        this.bulletParent.setWorldPosition(this.node.getPosition())
        this.bulletParent.addChild(bulletClone) // 先添加到场景中，再设置刚体的速度

        const rbody = bulletClone.getComponent(RigidBody)
        if (rbody) {
            // 给刚体施加一个向左的速度，例如速度为100单位/秒
            console.log(rbody)
            rbody.setLinearVelocity(new Vec3(0,0,-this.bulletVeolocity))
        }
    }

    update(delta:number){
        if(!this.isTouching)return
        this.timer += delta
        if(this.timer > this.bulletRate) {
            this.timer = 0
            this.fire()
        }
    }
}

