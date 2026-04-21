class Start extends Scene {
    create() {
        this.engine.setTitle(this.engine.storyData.Title);
        this.engine.addChoice("Begin the story");
    }

    handleChoice() {
        this.engine.gotoScene(Location, this.engine.storyData.InitialLocation); 
    }
}

class Location extends Scene {
    create(key) {
        let locationData = this.engine.storyData.Locations[key];
        this.engine.show(locationData["Body"]); 

        if("Choices" in locationData) {
            for(let choice of locationData["Choices"]) { 
                if(choice.Visible != false && this.engine.keyCount < 3){
                    this.engine.addChoice(choice["Text"], choice);  
                }
                else if(this.engine.keyCount == 3){
                    if(choice.Target != "End"){
                        this.engine.addChoice(choice["Text"], choice); 
                    }
                }
                else if(this.engine.keyCount >= 4){
                    this.engine.addChoice(choice["Text"], choice); 
                }
            }
        } else {
            this.engine.addChoice("The end.")
        }
    }

    handleChoice(choice) {
        if(choice) {
            if(choice.Visited == false){
                choice.Visited = true;
                this.engine.keyCount++;
                console.log(this.engine.keyCount);
            }
            /*if(choice == "Bookshelf Quote"){
                this.engine.bookshelfOpen = true;
            }*/
            this.engine.show("&gt; "+choice.Text);
            this.engine.gotoScene(Location, choice.Target);
        } else {
            this.engine.gotoScene(End);
        }
    }
}

class End extends Scene {
    create() {
        this.engine.show("<hr>");
        this.engine.show(this.engine.storyData.Credits);
    }
}

Engine.load(Start, 'myStory.json');