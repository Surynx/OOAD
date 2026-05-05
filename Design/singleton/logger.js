export class Logger {

    constructor() {

        if(!Logger.instance) {

            this.logger = [];
            Logger.instance = this;

        }

        return Logger.instance;
        
    }

    logFile(name) {
        this.logger.push(name);
        console.log("Pushed : "+name);
    }

    count() {
        console.log("Logs : "+this.logger.length);
    }
}

