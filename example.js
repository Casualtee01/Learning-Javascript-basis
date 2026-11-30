const friends = ["Aji", "Bosun", "Tolu"];

for (const friend in friends) {
  console.log(friend);
}


for (const friend of friends) {
  console.log(friend);
}


for (let index = 1; index < friends.length; index++){
  console.log(friends[index])
}