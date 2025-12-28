// function for inserting newRow
function insertNewRow(currentRowIndex) {
    let newRow = tbl.insertRow(currentRowIndex + 1);

    for (let i = 0; i < tbl.rows[currentRowIndex].cells.length; i++) {
        let newCell = newRow.insertCell(i);
        if (i != 0) {
            newCell.classList = "table-cell";
            newCell.setAttribute('contenteditable', '');
            newCell.id = columnToLetter(i).toString() + currentRowIndex.toString(); 
            newCell.classList.add(columnToLetter(i));                    
            newCell.classList.add((currentRowIndex + 1).toString());  
            newCell.addEventListener('contextmenu', () => { 
                openContextMenu(newCell);
            });   
        }
        else {
            newCell.textContent = currentRowIndex.toString();
            newCell.classList = "row-index";
            newCell.addEventListener("contextmenu", () => {
                openRowContextMenu(newCell);
            });
        }
    }
}

// function for inserting newColumn 
function insertNewColumn(columnIndex) {
    for (let i = 0; i < tbl.rows.length; i++) {
        let newCell = tbl.rows[i].insertCell(columnIndex);
        if (i != 0) {
            newCell.classList = "table-cell";
            newCell.setAttribute('contenteditable', '');
            newCell.id = columnToLetter(columnIndex) + i.toString();
            newCell.classList.add(columnToLetter(columnIndex));
            newCell.classList.add(i.toString());
            newCell.addEventListener('contextmenu', () => {
                openContextMenu(newCell);
            })
        }
        else {
            newCell.textContent = columnToLetter(columnIndex);
            newCell.classList = "column-index";
            newCell.addEventListener("contextmenu", () => {
                openColumnContextMenu(newCell);
            });
        }
    }
}

// function used to fix the indexes of the following rows
function fixFollowingRows(currentRowIndex) {
    for (let i = currentRowIndex + 1; i < tbl.rows.length; i++) {
        for (let j = 0; j < tbl.rows[i].cells.length; j++) {
            if (j == 0) {
                tbl.rows[i].cells[0].textContent = (parseInt(tbl.rows[i].cells[0].textContent) + 1).toString();
            }
            else {
                tbl.rows[i].cells[j].classList.remove(i-1);
                tbl.rows[i].cells[j].classList.add(i);
                tbl.rows[i].cells[j].id = columnToLetter(j) + i.toString();
            }
        }
    }
}

// function used to fix the indexes of the following columns
function fixFollowingColumns(columnIndex) {
    for (let i = 0; i < tbl.rows.length; i++) {
        for (let j = columnIndex; j < tbl.rows[i].cells.length; j++) {
            if (i == 0) {
                tbl.rows[i].cells[j].textContent = columnToLetter(j);
            }
            else {
                tbl.rows[i].cells[j].classList.remove(columnToLetter(j-1));
                tbl.rows[i].cells[j].classList.add(columnToLetter(j));
                tbl.rows[i].cells[j].id = columnToLetter(j) + i.toString();
            }
        }
    }
}

function createCell(cell, text) {
    let div = document.createElement('div');
    let txt =document.createTextNode(text);
    div.appendChild(txt);
    cell.appendChild(div);
}