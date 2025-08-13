import React from 'react';
import './App.css';
import MyButton from "./componants/MyButtons";
import MyButtonsIMG from "./componants/MyButtonsIMG";

function App() {
    return (
        <div className="App">
            <header className="App-header">
                Willkommen bei meiner 05er Fan-website!
            </header>
            <main className="App-main">
                <MyButton
                    href={"https://www.tiktok.com/@mainz05er/video/7369294473366474017?q=mainzaaaaaaa&t=1755011642802"}
                    label="Tiktok Video"
                />
                <MyButton
                    href={"https://www.mainz05.de"}
                    label="Mainz05"
                />
            </main>
            <footer className="App-footer">
                <MyButton
                    href={"https://shop.mainz05.de/?productId=b0ae555de2784e4f966fff20d9079146"}
                    label="Fanshop Mainz05"
                />
                <MyButtonsIMG
                    href={"https://kicker.de"}
                    imgSrc="/kicker-logo.png"
                    label="Kicker"
                />
                <MyButtonsIMG
                    href={"https://www.mainz05.de"}
                    imgSrc="/mainz-logo.jpg"
                    label="Mainz05"
                />
            </footer>
        </div>
    );
}

export default App;