//Implementing a traditional array in JavaScript

class traditionalArray {
    constructor(size) {
        this.size = size
        this.data = {}
        this.length = 0

        for (let i = 0; i < size; i++) {
            this.data[i] = undefined
        }
   }

   set(index, value) {
    if (index >= 0 && index < this.size) {
        this.data[index] = value
        this.length++
    } else {
        console.log('Your index is out of bounds')
    }
    }

    get(index) {
        if (index >= 0 && index < this.size) {
            return this.data[index]
    } else {
        throw new Error('Your index is out of bounds')
    }
    }

    returnLength() {
        return this.length
    }

    toString() {
        let result = '['
        for (let i = 0; i < this.size; i++) {
            if (this.data[i] !== undefined) {
                if(i !== this.length - 1){
                    result += this.data[i] + ', '
                } else {
                    result += this.data[i]
                }
    } 
    }
    result += ']'
    return result
}

    clone() {
        let newArray = new traditionalArray(this.size)
        for (let i = 0; i < this.size; i++) {
            newArray.set(i, this.data[i])
        }
        newArray.length = this.length
        return newArray
    }

   findIndex(value) {
    for (let i = 0; i < this.size; i++) {
        if (this.data[i] === value) {
            return i
        }
   } 
    return -1
}

   contains(value) {
    for (let i = 0; i < this.size; i++) {
        if (this.data[i] === value) {
            return true
        } else {
            return false
        }
   }
}
}

/*const arr = new traditionalArray(5)
arr.set(0, 30)
arr.set(1, 50)
console.log(arr.get(1)) 
console.log(arr.returnLength())
console.log(arr.toString())
const clonedArr = arr.clone()
console.log(clonedArr.toString())
console.log(arr.findIndex(50))
console.log(arr.contains(30))   */