type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  // const age = user.age; // ดึงมาสร้างตัวแปรชั่วคราวของเราเอง

  // if (age !== undefined) {
  //     return age >= 18; // ผ่านฉลุย! TypeScript รู้แล้วว่า age ตรงนี้ไม่มีทางเป็น undefined
  // } else {
  //     return false;
  // }

  // ถ้า user.age มีค่า ก็นำไปเทียบ >= 18 
    // แต่ถ้า user.age เป็น undefined (หรือไม่มีส่งมา) จะได้ผลลัพธ์เป็น false ทันที
    return (user.age ?? 0) >= 18;
    // หมายเหตุ: ใช้ user.age ?? 0 หรือจะเขียนแบบสั้นกระชับสุดๆ คือ return user.age ? user.age >= 18 : false; ก็ได้เช่นกันครับ)
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ 'user.age' is possibly 'undefined'.
