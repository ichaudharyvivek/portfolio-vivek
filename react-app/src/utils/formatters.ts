/** Age from year of birth (current year - 1 before birthday) */
export function getAge(yearOfBirth: number): number {
  const now = new Date()
  return now.getFullYear() - yearOfBirth - 1
}
