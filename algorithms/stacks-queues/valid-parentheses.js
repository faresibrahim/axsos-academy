var isValid = function (arr) {
    len = arr.length;
    var stack = [];
    if (len == 0) {
        console.log("array is empty");
        return false
    }

    for (var i = 0; i < arr.length; i++) {
        if (arr[i] == "{" || arr[i] == "[" || arr[i] == "(") {
            stack.push(arr[i]);
        }
        else {
            if (stack.length == 0) {
                return false;
            }
            if (arr[i] == "}" && stack[stack.length - 1] == "{") {
                stack.length -= 1;
            }
            else if (arr[i] == ")" && stack[stack.length - 1] == "(") {
                stack.length -= 1;
            }
            else if (arr[i] == "]" && stack[stack.length - 1] == "[") {
                stack.length -= 1;
            }
            else {
                return false;
            }
        }
    }
    if (stack.length == 0) {
        return true;
    }
    else { return false; }
};


console.log(isValid("()"));
console.log(isValid("()[]{}"));
console.log(isValid("{[]}"));
console.log(isValid("[({})]"));

console.log(isValid("(]"));
console.log(isValid("([)]"));
console.log(isValid("(("));
console.log(isValid("]"));
console.log(isValid("["));
console.log(isValid(""));
console.log(isValid("(()"));
console.log(isValid("())"));       