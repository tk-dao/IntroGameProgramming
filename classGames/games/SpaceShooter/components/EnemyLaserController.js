
//controls the laser every frame
class EnemyLaserController extends Component{


    update(){
        //moves the laser upwards
        this.transform.position.y += Time.deltaTime * 2000


        if(this.transform.position.y > 20000){
            this.gameObject.destroy()
        }

        
    }
}