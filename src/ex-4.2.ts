function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase();    
  } else {
    return "Not a string"
  }
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ 'data' is of type 'unknown'. 
// TypeScript ไม่รู้ว่า data เป็นชนิดข้อมูลอะไรจึงไม่กล้าเรียก method อย่าง toUpperCase