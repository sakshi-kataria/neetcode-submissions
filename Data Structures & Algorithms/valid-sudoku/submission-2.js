class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */

    /* Brute Force 
    Time complexity: O ( n 2 )
    Space complexity: O ( n 2 )
    */
    isValidSudokuBruteForce(board) {
       
        for(let i=0;i<9;i++){
            let col={}, row={};
            let square={};
            for(let j=0;j<9;j++){

                // row duplicate check
                if(board[i][j]!=="."){
                    if(row[board[i][j]]) return false;
                    row[board[i][j]] = true;
                    
                }
                
                // col duplicate check
                if(board[j][i]!=="."){
                    if(col[board[j][i]])  return false;
                    col[board[j][i]] = true;
                }
 
            }
            let startRow = Math.floor(i / 3) * 3;
            let startCol = (i % 3) * 3;

            for(let k=0; k<3; k++){ // k controls movement across the 3 rows.
                for(let l =0;l<3;l++){ // l controls movement across the 3 columns.
                    let r= startRow + k;
                    let c = startCol + l;
                    // console.log(squareRow,squareCol)
                    if(board[r][c]!=='.'){
                        if(square[board[r][c]]) return false;
                        square[board[r][c]] = true;
                    }
                }

            }   
        }
        return true;
            /* square duplicate check
                i → which box?
                k → which row inside that box?
                l → which column inside that box?
            */
            /* r = Math.floor(i / 3) * 3 + k;
                - i / 3 → tells which group of boxes (top, middle, bottom).
                - Math.floor() → removes decimals.
                - * 3 → gets the actual starting row (0, 3, 6).
                - + k → moves down inside the box.  
            */
            /* c = (i % 3) * 3 + l;
                - i % 3 → tells which box column (left, middle, right).
                - * 3 → gets the actual starting column (0, 3, 6).
                - + l → moves right inside the box.
            */
            /* EXAMPLE- with i = 5, k = 1, l = 2:
                
                We have 9 boxes:
                0   1   2
                3   4   5
                6   7   8

                Box 5 — actual board indexes
                [3][6]  [3][7]  [3][8]
                [4][6]  [4][7]  [4][8]
                [5][6]  [5][7]  [5][8]

                r = Math.floor(5 / 3) * 3 + 1= 4
                c = (5 % 3) * 3 + 2= 8

                Result: board[4][8]

                Memory trick:
                - i → Find the box.
                - Math.floor(i/3) → Starting row.
                - i % 3 → Starting column.
                - k → Move down.
                - l → Move right. 
            */
    }

    isValidSudoku(board){
        const cols = {};
        const rows = {};
        const squares = {};

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                 const num = board[r][c];
                if (num === '.') continue;
                /* 
                    This identifies which 3×3 box the current cell belongs to.
                    A Sudoku board has 9 boxes.
                    -Why do we need squareKey?
                        Because all cells belonging to the same 3×3 box must share the same Set.
                 */
                const squareKey = `${Math.floor(r / 3)},${Math.floor(c / 3)}`; 

                /*
                    rows = {
                        0 => Set { '5', '3', '7' },
                        1 => Set { '6', '9', '1' },
                        2 => Set { '8', '2' }
                    }
                    cols = {
                        0 => Set { '5', '6', '8' },
                        1 => Set { '3', '9', '2' },
                        2 => Set { '7', '1' }
                    }
                    squares = {
                        "0,0" => Set { '5', '3', '6' },
                        "0,1" => Set { '7', '8', '9' },
                        "1,0" => Set { '1', '2', '4' }
                    }
                 */
                console.log('row.........',rows)

                /*
                    If no duplicate is found, store the number in all three Sets.
                    First, initialize the Sets if they don't exist:
                 */
                if(rows[r]?.has(num) || cols[c]?.has(num) ||
                 squares[squareKey]?.has(num)){
                    return false;
                }
                
               /**
                Why?
                -Because when we encounter a row, column or box for the first time, 
                its Set hasn't been created yet.

                Then insert the number: 
                */
                if (!rows[r]) rows[r] = new Set();
                if (!cols[c]) cols[c] = new Set();
                if (!squares[squareKey]) squares[squareKey] =new Set();

                 // 
                rows[r].add(num);
                cols[c].add(num);
                squares[squareKey].add(num);
            }
        }
           return true;
    }
}

/*
                        Visit each cell
                            |
                    Calculate its 3×3 box
                            |
                    Check row, column and box for duplicates
                            |
                            |
                  __________  __________
                 |                      |
            Duplicate found         No duplicate
                |                       |
            return false            Store number

                            |
                            |
                        All cells valid → return true
 */
