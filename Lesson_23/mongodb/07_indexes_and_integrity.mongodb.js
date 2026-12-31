// יצירת אינדקס על שדה המחלקה
db.employees.createIndex({ departmentId: 1 });
// הצגת כלל האינדקסים בקולקציית העובדים
db.employees.getIndexes();
// אינדקס לחיפוש לפי מחלקה ומיון לפי משכורת
db.employees.createIndex({
  departmentId: 1,
  salary: -1
});
// ניתוח תוכנית הביצוע ונתוני הביצועים של השאילתה
db.employees.find({
  departmentId: 1
}).explain("executionStats");

//הצג את האינדקסים הקיימים בקולקציית העובדים.
db.employees.getIndexes();
//הרץ את שאילתת ה-explain לפני יצירת האינדקס
db.employees.find({
  departmentId: 1
}).explain("executionStats");
//צור אינדקס על departmentId
db.employees.createIndex({ departmentId: 1 });
//הרץ שוב את אותה שאילתת explain
db.employees.find({
  departmentId: 1
}).explain("executionStats");