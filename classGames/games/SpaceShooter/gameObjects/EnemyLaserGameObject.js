
//actual laser as game object
class EnemyLaserGameObject extends GameObject{
    constructor(){
        super("EnemyLaser", [], "lasers")
        //adds laser controller as component so it can move
        this.addComponent(new EnemyLaserController())
        //adds polygon as component so we can change the shape
        this.addComponent(new Polygon(), {fillStyle:"red", points:Assets.lightning})
        this.transform.scale = new Vector2(.5, .5)
        this.addComponent(new Collider())

    }
}