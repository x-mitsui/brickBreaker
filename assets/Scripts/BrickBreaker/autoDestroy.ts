import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('autoDestroy')
export class autoDestroy extends Component {
    start() {

    }

    update(deltaTime: number) {
        if(this.node.getWorldPosition().y<-100)(
            this.node.destroy()
        )
    }
}

