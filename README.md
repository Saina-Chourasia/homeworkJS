# homeworkJS
# JavaScript Notes

## 1. var

var is used to create a variable.
We can change its value later.

Example:

```javascript
var name = "Saina";
name = "sakshi";

console.log(name);
```

Output: sakshi

## 2. let

let is also used to create a variable.
We can change its value, but we cannot
declare the same variable again in the same scope.

Example:

```javascript
let age = 18;
age = 19;

console.log(age);
```

Output: 19

## 3. const

const is used when we don't want to
reassign a variable.

Example:

```javascript
const city = "Bangalore";

console.log(city);
```

Output: Bangalore

## Difference between var, let and const

- var: Can be updated and redeclared.
- let: Can be updated but not redeclared
  in the same scope.
- const: Cannot be reassigned or redeclared
  in the same scope.
