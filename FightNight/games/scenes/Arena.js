
//main starting scene
class Arena extends Scene{

    state = "countdown"
    winnerText = ""
    countdown = 3
    fightTextTimer = 0

    constructor(){
        super("transparent")

        this.gameObjects[0].transform.position = new Vector2(Engine.width / 2, Engine.height / 2)

        this.instantiate(new StarsGameObject())

        this.instantiate(new Stage(), new Vector2(3000, 1500))

        let playerOne = this.instantiate(new PlayerOne(), new Vector2(2000, 1400))
        let playerTwo = this.instantiate(new PlayerTwo(), new Vector2(4000, 1400))

        this.equip(playerOne, CharacterData.p1) 
        this.equip (playerTwo, CharacterData.p2)

        this.makePortrait(CharacterData.p1, new Vector2(400, Engine.height - 300))
        this.makePortrait(CharacterData.p2, new Vector2(5600, Engine.height - 300))

        this.makeHealthBar(playerOne, new Vector2(600, Engine.height - 300))
        let p2Bar = this.makeHealthBar(playerTwo, new Vector2(5400, Engine.height - 300))
        p2Bar.transform.scale = new Vector2(-1, 1)

        this.makeAbility(CharacterData.p1.abilities[0], CharacterData.p1, "F", new Vector2(600, Engine.height - 1000), playerOne)
        this.makeAbility(CharacterData.p1.abilities[1], CharacterData.p1, "G", new Vector2(1000, Engine.height - 700), playerOne)
        this.makeAbility(CharacterData.p2.abilities[0], CharacterData.p2, "]", new Vector2(5400, Engine.height - 1000), playerTwo)
        this.makeAbility(CharacterData.p2.abilities[1], CharacterData.p2, "\\", new Vector2(5000, Engine.height - 700), playerTwo)


        let overlay = new GameObject("Overlay", [], "hud")
        overlay.addComponent(new OverlayController())
        this.overlay = this.instantiate(overlay)
        

    }

    update(){
        if(this.state != "playing"){
            this.overlay.update()
            return
        }

        super.update()

        let p1Alive = GameObject.find("PlayerOne")
        let p2Alive = GameObject.find("PlayerTwo")

        if(!p1Alive || !p2Alive){
            this.state = "won"
            if(!p1Alive && !p2Alive) this.winnerText = "DRAW"
            else if(p1Alive) this.winnerText = "PLAYER ONE WINS!!"
            else this.winnerText = "PLAYER TWO WINS!!"
        }
    }

    equip(player, data){
        for(const item of data.equipment){
            let weapon = this.instantiate(new WeaponGameObject(item, data.fillStyle), item.offset.clone())
            weapon.transform.setParent(player.transform)

            if(item == Equipment.shield || item == Equipment.buckler){
                player.getComponent(SkillController).shield = weapon
            }
        }
    }

    makePortrait(data, position){
        let portrait = new GameObject("Portrait", [], "hud")
        portrait.addComponent(new Circle(), {radius: 200, fillStyle: "rgb(40, 40, 40)"})
        this.instantiate(portrait, position)

        let icon = new GameObject("PortraitIcon", [], "hud")
        icon.addComponent(new Polygon(), {fillStyle: data.fillStyle, points: data.shape})
        this.instantiate(icon, new Vector2(0, 0))
        icon.transform.scale = new Vector2(0.8, 0.8)
        icon.transform.setParent(portrait.transform)
    }

    makeHealthBar(player, position){
        let bar = new GameObject("HealthBar", [], "hud")
        bar.addComponent(new HealthBar(), {character: player})
        this.instantiate(bar, position)
        return bar
    }

    makeAbility(ability, data, key, position, player){
        let slot = new GameObject("AbilitySlot", [], "hud")
        slot.addComponent(new Circle(), {radius: 130, fillStyle: "rgb(40, 40, 40)"})
        this.instantiate(slot, position)

        let icon = new GameObject("AbilityIcon", [], "hud")
        icon.addComponent(new Polygon(), {fillStyle: data.fillStyle, points: ability.icon})
        this.instantiate(icon, new Vector2(0, 0))
        icon.transform.scale = new Vector2(1.6, 1.6)
        icon.transform.setParent(slot.transform)

        if(ability.cooldown){
            let overlay = new GameObject("CooldownOverlay", [], "hud")
            overlay.addComponent(new CooldownOverlay(), {
                skills: player.getComponent(SkillController),
                cooldown: ability.cooldown,
            })
            this.instantiate(overlay, new Vector2(0, 0))
            overlay.transform.setParent(slot.transform)
        }

        let label = new GameObject("AbilityKey", [], "hud")
        label.addComponent(new TextLabel(), {text: key, font: "bold 120px Impact", fillStyle: "white", textAlign: "center"})
        this.instantiate(label, new Vector2(0, -170))
        label.transform.setParent(slot.transform)

        return slot
    }
}