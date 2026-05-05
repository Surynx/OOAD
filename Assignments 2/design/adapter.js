class LegacyPrinter {

    print(text) {

        console.log("Printing from Legacy Printer:", text);
    }
}

class ModernPrinter {

    printDocument(doc) {
        console.log("Printing from Modern Printer:", doc);
    }
}

class PrinterAdapter {

    constructor(printer) {
        this.printer = printer
    } 

    print(text) {
        this.printer.printDocument(text);
    }
}

const printer = new LegacyPrinter();
const newPrinter = new PrinterAdapter(new ModernPrinter());

printer.print("soorya")
newPrinter.print("soorya")
