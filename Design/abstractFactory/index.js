class LightThemeFactory {

    createButton() {
        return "light button"
    }

    createInputBox() {
        return "light input box"
    }
}

class DarkThemeFactory {

    createButton() {
        return "Dark button"
    }

    createInputBox() {
        return "Dark input box"
    }
}

function buildUI(factory) {

    let btn = factory.createButton();
    let input = factory.createInputBox();

    console.log(btn);
    console.log(input);
}

let darkTheme = new DarkThemeFactory();

buildUI(darkTheme)