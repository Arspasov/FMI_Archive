let socket = io.connect('http://localhost:1234');

socket.on('changedCellValue', data => {
    document.getElementById(data.id).textContent = data.value;
    placeCaretAtEnd(document.getElementById(data.id));
});

socket.on('insertColumn', data => {
    insertNewColumn(data.currentColumn);
    fixFollowingColumns(data.currentColumn);
})

socket.on('insertRow', data => {
    insertNewRow(data.currentRow);
    fixFollowingRows(data.currentRow);
})

socket.on('changedCellCSS', data => {
    document.getElementById(data.id).style.cssText = data.value;
});

// function for fixing the caret when editing through web the innerText of the cells
function placeCaretAtEnd(el) {
    el.focus();
    if (typeof window.getSelection != "undefined"
            && typeof document.createRange != "undefined") {
        var range = document.createRange();
        range.selectNodeContents(el);
        range.collapse(false);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
    } else if (typeof document.body.createTextRange != "undefined") {
        var textRange = document.body.createTextRange();
        textRange.moveToElementText(el);
        textRange.collapse(false);
        textRange.select();
    }
}