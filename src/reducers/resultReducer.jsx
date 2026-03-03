function ResultReducer(currnentResultState, action) {

    const type = action.type
    if (type == "Sum") {
        const { FirstNamber, SecondNamber } = action.payload
        return Number(FirstNamber) + Number(SecondNamber)
    } else if (type == "Subtrack") {
        const { FirstNamber, SecondNamber } = action.payload
        return Number(FirstNamber) - Number(SecondNamber)
    } else if (type == "Mulltipy") {
        const { FirstNamber, SecondNamber } = action.payload
        return Number(FirstNamber) * Number(SecondNamber)
    } else if (type == "Divide") {
        const { FirstNamber, SecondNamber } = action.payload
        return Number(FirstNamber) / Number(SecondNamber)

    }


}

export default ResultReducer