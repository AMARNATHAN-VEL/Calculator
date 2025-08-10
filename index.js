let input = document.querySelector("input");

function addVal(value) {
  input.value += value;
}

function clearVal() {
  input.value = "";
}

function delVal() {
  input.value = input.value.slice(0, input.value.length - 1);
}

function evalVal() {
  if (input.value == "") {
    input.value = "";
  } else {
    input.value = eval(input.value);
  }
}
