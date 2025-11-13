export interface Direction {
    toRight(): Direction
    toLeft(): Direction
    toString(): string
}

export class North implements Direction {
    toRight = (): East => new East()
    toLeft = (): West => new West()
    toString = (): string => 'North'
}

export class East implements Direction {
    toRight = (): South => new South()
    toLeft = (): North => new North()
    toString = (): string => 'East'
}

export class South implements Direction{
    toRight = (): West => new West()
    toLeft = (): East => new East()
    toString = (): string => 'South'
}

export class West implements Direction{
    toRight = (): North => new North()
    toLeft = (): South => new South()
    toString = (): string => 'West'
}
