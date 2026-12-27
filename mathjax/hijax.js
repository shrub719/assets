MathJax ??= {};
MathJax.chtml ??= {};
MathJax.chtml.fontURL = "/assets/mathjax/woff2/";

function hijackUrl(url) {
    if (!url.includes("@mathjax")) return url;

    const filename = url.split("/").pop();
    return "/assets/mathjax/dynamic/" + filename;
}

const realAppendChild = Node.prototype.appendChild;

Node.prototype.appendChild = function(node) {
    if (node instanceof HTMLScriptElement && node.src) {
        node.src = hijackUrl(node.src);
    }

    return realAppendChild.call(this, node);
};

const script = document.createElement("script");
script.src = "/assets/mathjax/tex-chtml.js";
script.defer = true;
document.head.appendChild(script);

