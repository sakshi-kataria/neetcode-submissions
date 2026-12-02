class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */

    /* Brute Force 

    Time complexity: O ( n 2 )
    Space complexity: O ( n 2 )
    */
    isValidSudoku(board) {
       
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
}
