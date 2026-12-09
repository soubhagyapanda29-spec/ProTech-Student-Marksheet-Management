// Report specifies UGC grade labels/points but does not provide percentage cut-offs.
// These default bands are configurable institutional assumptions; confirm with your university.
export function getGrade(percentage){
  if(percentage>=90)return {grade:'O',gradePoint:10};
  if(percentage>=80)return {grade:'A+',gradePoint:9};
  if(percentage>=70)return {grade:'A',gradePoint:8};
  if(percentage>=60)return {grade:'B+',gradePoint:7};
  if(percentage>=50)return {grade:'B',gradePoint:6};
  if(percentage>=45)return {grade:'C',gradePoint:5};
  if(percentage>=40)return {grade:'P',gradePoint:4};
  return {grade:'F',gradePoint:0};
}
export function calculateSGPA(records){
  if(!records.length)return 0;
  const credits=records.reduce((s,r)=>s+Number(r.subjectId.credits),0);
  if(!credits)return 0;
  return Number((records.reduce((s,r)=>s+Number(r.subjectId.credits)*r.gradePoint,0)/credits).toFixed(2));
}
export function calculateCGPA(semesters){
  const credits=semesters.reduce((s,x)=>s+x.credits,0);
  if(!credits)return 0;
  return Number((semesters.reduce((s,x)=>s+x.sgpa*x.credits,0)/credits).toFixed(2));
}
