read -p "Enter the number: " a
sum=0

while (( a != 0 ))
do
  x=$(( a % 10 ))
  sum=$(( sum + x * x ))
  a=$(( a / 10 ))
done

echo "The sum of squares of digits is $sum"
