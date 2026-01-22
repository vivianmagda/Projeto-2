function formatMoney(value) {
    value = Math.ceil(value.toFixed(2)*100)/100
    return `\$ ${value}`    
}

function formatSplit(value){
    if(value == 1) return `1 Person`
    return value + ` People`
}

function update() {
    let yourBill = Number(document.getElementById(`yourBill`).value)
    let tipPercent = document.getElementById(`tipInput`).value
    let splitValue = document.getElementById(`splitInput`).value

    let tipValue = yourBill * tipPercent / 100
    let totalWithTip = yourBill + tipValue    
    let billEach = totalWithTip/splitValue

    document.getElementById(`tipPercent`).innerHTML = tipPercent + ` %`
    document.getElementById(`tipValue`).innerHTML = formatMoney(tipValue)
    document.getElementById(`totalWithTip`).innerHTML = formatMoney(totalWithTip)
    document.getElementById(`splitValue`).innerHTML = formatSplit(splitValue)
    document.getElementById(`billEach`).innerHTML = formatMoney(billEach)
}

