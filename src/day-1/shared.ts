export type Node = { id: number; count: number }

export function shiftAndInsert<T>(collection: T[], item: T, position: number) {
    collection.push(collection[collection.length - 1]!)

    for (let swapIndex = collection.length - 1; swapIndex > position; swapIndex--) {
        collection[swapIndex] = collection[swapIndex - 1]!
    }

    collection[position] = item
}

export class Heap<T> {
    private _data: T[] = []
    private compare: (a: T, b: T) => number

    get data(): T[] {
        return this._data
    }

    constructor(compare: typeof this.compare) {
        this.compare = compare
    }

    get size(): number {
        return this.data.length
    }

    peek(): T | undefined {
        return this.data[0]
    }

    push(item: T): void {
        this._data.push(item)

        this.shiftUp(this._data.length - 1)
    }

    pop(): T | undefined {
        if (this._data.length === 0) return undefined

        const top = this._data[0]
        const last = this._data.pop()!

        if (this._data.length > 0) {
            this._data[0] = last
            this.shiftDown(0)
        }

        return top
    }

    private parent(i: number): number {
        return Math.floor((i - 1) / 2)
    }

    private shiftUp(i: number): void {
        if (i === 0) {
            return
        }

        const parent = this.parent(i)

        if (this.compare(this._data[i]!, this._data[parent]!) >= 0) {
            return
        }

        this.swap(i, parent)
        this.shiftUp(parent)
    }

    private shiftDown(i: number): void {
        const left = 2 * i + 1
        const right = 2 * i + 2
        let smallest = i

        if (left < this._data.length && this.compare(this._data[left]!, this._data[smallest]!) < 0) {
            smallest = left
        }
        if (right < this._data.length && this.compare(this._data[right]!, this._data[smallest]!) < 0) {
            smallest = right
        }
        if (smallest === i) {
            return
        }

        this.swap(i, smallest)
        this.shiftDown(smallest)
    }

    private swap(a: number, b: number): void {
        if (!this._data[a] || !this.data[b]) {
            throw new Error('Failed to swap values! Some of the targets are invalid')
        }

        ;[this._data[a]!, this._data[b]!] = [this._data[b]!, this._data[a]!]
    }
}
