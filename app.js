  /* =========================
       ✅ REST OPERATOR
    ========================== */

    // 1️⃣ sumAll – unlimited numbers
    function sumAll(...numbers) {
      return numbers.reduce((sum, n) => sum + n, 0);
    }
    console.log("1️⃣ sumAll:", sumAll(1, 2, 3, 4, 5));

    // 2️⃣ findMax
    function findMax(...numbers) {
      return Math.max(...numbers);
    }
    console.log("2️⃣ findMax:", findMax(10, 45, 22, 90, 5));

    // 3️⃣ greetUsers
    function greetUsers(message, ...names) {
      return `${message}: ${names.join(", ")}`;
    }
    console.log("3️⃣ greetUsers:", greetUsers("Hello", "Ali", "Ahmed", "Sara"));

    // 4️⃣ Array destructuring with rest
    let arr = [10, 20, 30, 40, 50];
    let [first, second, ...restArr] = arr;
    console.log("4️⃣ first:", first, "second:", second, "rest:", restArr);

    // 5️⃣ Object destructuring with rest
    let student = {
      name: "Ali",
      age: 20,
      class: "JS",
      city: "Karachi"
    };
    let { name, ...restStudent } = student;
    console.log("5️⃣ name:", name, "rest:", restStudent);

    // 6️⃣ First argument + rest
    function collectItems(firstItem, ...others) {
      return { firstItem, others };
    }
    console.log("6️⃣ collectItems:", collectItems("Apple", "Banana", "Mango", "Orange"));

    // 7️⃣ filterEven
    function filterEven(...numbers) {
      return numbers.filter(n => n % 2 === 0);
    }
    console.log("7️⃣ filterEven:", filterEven(1, 2, 3, 4, 5, 6));

    // 8️⃣ Rest not at last position (ERROR example)
    // ❌ This will cause SyntaxError
    // function wrong(a, ...b, c) {}
    console.log("8️⃣ Error: Rest parameter must be the LAST parameter.");

    // 9️⃣ Combine strings into sentence
    function makeSentence(...words) {
      return words.join(" ");
    }
    console.log("9️⃣ Sentence:", makeSentence("JavaScript", "is", "very", "powerful"));

    // 🔟 Multiply first argument & return rest
    function multiplyFirst(first, ...others) {
      return {
        doubled: first * 2,
        remaining: others
      };
    }
    console.log("🔟 multiplyFirst:", multiplyFirst(5, 10, 20, 30));


    /* =========================
       ✅ SPREAD OPERATOR
    ========================== */

    // 1️⃣ Copy array
    let originalArr = [1, 2, 3];
    let copiedArr = [...originalArr];
    copiedArr.push(4);
    console.log("1️⃣ original:", originalArr, "copied:", copiedArr);

    // 2️⃣ Merge arrays
    let a = [1, 2, 3];
    let b = [4, 5, 6];
    let merged = [...a, ...b];
    console.log("2️⃣ merged:", merged);

    // 3️⃣ Insert values in middle
    let nums = [1, 2, 6, 7];
    let result = [...nums.slice(0, 2), 3, 4, 5, ...nums.slice(2)];
    console.log("3️⃣ inserted:", result);

    // 4️⃣ Function with spread
    function addThree(a, b, c) {
      return a + b + c;
    }
    let values = [10, 20, 30];
    console.log("4️⃣ addThree:", addThree(...values));

    // 5️⃣ Copy object & add property
    let user = { name: "Ahmed", age: 22 };
    let newUser = { ...user, city: "Karachi" };
    console.log("5️⃣ newUser:", newUser);

    // 6️⃣ Override property
    let updatedUser = { ...user, age: 25 };
    console.log("6️⃣ overridden:", updatedUser);

    // 7️⃣ Shallow copy behavior
    let nestedObj = {
      name: "Ali",
      skills: { js: true }
    };
    let shallowCopy = { ...nestedObj };
    shallowCopy.skills.js = false;
    console.log("7️⃣ original:", nestedObj);
    console.log("7️⃣ shallowCopy:", shallowCopy);

    // 8️⃣ Remove duplicates
    let dupArr = [1, 2, 2, 3, 4, 4, 5];
    let uniqueArr = [...new Set(dupArr)];
    console.log("8️⃣ unique:", uniqueArr);

    // 9️⃣ Reverse array without modifying original
    let revArr = [1, 2, 3, 4];
    let reversed = [...revArr].reverse();
    console.log("9️⃣ original:", revArr, "reversed:", reversed);

    // 🔟 combineData function
    function combineData(obj1, obj2) {
      return { ...obj1, ...obj2 };
    }
    console.log("🔟 combineData:", combineData(
      { name: "Ali", age: 20 },
      { age: 22, city: "Karachi" }
    ));