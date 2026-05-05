import { Logger } from "./logger.js";

const logger = new Logger();

export function second() {

    logger.count();
    logger.logFile("second file");
    logger.count();
}