// Var Scope

/* var is function-scoped, not block-scoped
A var variable is accessible anywhere inside the function where it’s declared
If declared outside a function, it becomes global
var ignores {} blocks like if, for, while
var is hoisted and initialized with undefined */

function demo() {
  if (true) {
    var x = 10;
  }
  console.log(x); // ✅ 10 (because var is function-scoped)
}

demo();


// let variable

/* let is block-scoped, meaning it is accessible only within the block {} in which it is declared, such as if, for, or while blocks.
let does not leak outside blocks
let cannot be re-declared in the same scope
let is hoisted but not initialized (Temporal Dead Zone) */

if (true) {
  let x = 10;
}

console.log(x); // ❌ ReferenceError


if (true) {
  var y = 20;
}

console.log(y); // ✅ 20


// let compare var and let with example 
// for var this is correct and will get the result

function demo() {
  if (true) {
    var x = 10;
  }
  console.log(x); // ✅ 10 (because var is function-scoped)
}

demo();


// but in case of let will get error 

function demo() {
  if (true) {
    let x = 10;
  }
  console.log(x); // ❌ ReferenceError
}

// right way using let is -

function demo() {
  let x;
  if (true) {
    x = 10;
  }
  console.log(x); // ✅ 10
}

// const variable

// const is block-scoped and cannot be reassigned after declaration.
// However, objects and arrays declared with const can still be mutated.
// const protects the reference, not the value.


// Primitive (looks immutable)
const x = 10;
x = 20; // ❌ TypeError

// Object (mutable!)
const user = { name: "Jatin" };
user.name = "Rahul"; // ✅ allowed

//Array (mutable!)
const arr = [1, 2, 3];
arr.push(4); // ✅ allowed

//Reassignment (not allowed)
arr = []; // ❌ TypeError