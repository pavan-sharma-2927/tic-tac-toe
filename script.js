let win_condition = [[0, 1, 2], [3, 4, 5], [6, 7, 8],
                     [0, 3, 6], [1, 4, 7], [2, 5, 8],
                     [2, 4, 6], [0, 4, 8]]
let player1 = []
let player2 = []
let computer=[]
let empty_box=[]
let current_player = 'X'
let game_over = false
let boxes = document.querySelectorAll(".box")
let msg = document.getElementById("msg")
let again = document.getElementById("again")


//  player v/s player
moves = (box) => {
    if (game_over) {
        return
    }

    if (box.innerText !== "") {
        msg.innerText = "choose Empty box"
        return
    }
    let index = Array.from(boxes).indexOf(box)
    box.innerText = current_player
    if (current_player === 'X') {
        player1.push(index)
        player1.sort()
        current_player = 'O'
    } else {
        player2.push(index)
        player2.sort()
        current_player = 'X'
    }
    for (let win of win_condition) {
        if (win.every(index => player1.includes(index))) {
            msg.innerText = "Player 1 WIN"
            end_game()
            return
        }

        if (win.every(index => player2.includes(index))) {
            msg.innerText = "Player 2 WIN"
            end_game()
            return
        }
    }

    if (player1.length + player2.length === 9) {
        msg.innerText = "it's draw"
        end_game()
        return
    }

    msg.innerText = "Player " + current_player + " turn"
}

// computer v/s player

cMoves=(box)=>{
     if (game_over) {
        return
    }
    if(player1!==null){
        msg.innerText=" Computer turn"
    }
    let index = Array.from(boxes).indexOf(box)
    if (box.innerText !== "") {
        msg.innerText = "choose Empty box"
        return
    }
    box.innerText = current_player
    if (current_player === 'X') {
        player1.push(index)
        player1.sort()
    }
    for (let win of win_condition) {
        if (win.every(index => player1.includes(index))) {
            msg.innerText = "Player WIN"
            end_game()
            return
        }
    }
    if (player1.length + computer.length === 9) {
        msg.innerText = "it's draw"
        end_game()
        return
    }

    setTimeout(() => {
        if(game_over){
            return
        }
        msg.innerText=" Player turn"
        let empty_box = []
        boxes.forEach((box, index) => {
            if (box.innerText === "") {
                empty_box.push(index)
            }
        })
    
        let random_Index = Math.floor(Math.random() * empty_box.length)
        let computerMove = empty_box[random_Index]

        boxes[computerMove].innerText = "O"
        computer.push(computerMove)
   

        for (let win of win_condition) {
        if (win.every(index => computer.includes(index))) {
            msg.innerText = "computer WIN"
            end_game()
            return
        }}
        if (player1.length + computer.length === 9) {
        msg.innerText = "it's draw"
        end_game()
        return
        }
    },1000)
    

}
end_game = () => {
    game_over = true
    again.style.display = "block"
}
restart = () => {
    player1 = []
    player2 = []
    computer = []
    current_player = 'X'
    game_over = false
    again.style.display = "none"
    msg.innerText = "Player X, you start!"
    boxes.forEach((box) => {
        box.innerText = ""
    })
}
