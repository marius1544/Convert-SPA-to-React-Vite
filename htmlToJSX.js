export function htmlToJsx(html) {
    return html
        .replace(/\bclass=/g, "className=")
        .replace(/\bfor=/g, "htmlFor=");
}