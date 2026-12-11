"""Small arithmetic helpers used by the demo service."""


def add(left, right):
    return left + right


def average(values):
    total = 0
    for value in values:
        total += value
    return total / len(values)


def clamp(value, low, high):
    if value < low:
        return low
    if value > high:
        return high
    return value
