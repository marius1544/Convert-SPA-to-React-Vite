import { app, dialog } from "electron";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";

app.whenReady().then(async () => {

    const result = await dialog.showOpenDialog({
        properties: ["openDirectory"]
    });

    if (!result.canceled) {

        const projectPath = result.filePaths[0];

        console.log("Valgt mappe:");
        console.log(projectPath);

        const outputPath = path.join(
            projectPath,
            "react-output"
        );

        console.log("Genererer Vite-prosjekt...");

        execSync(
            `npm create vite@latest "${outputPath}" -- --template react`,
            {
                stdio: "inherit"
            }
        );

        console.log("Ferdig!");
    }

    app.quit();
});