function check_sum(){
  a=$(($1))
  b=$(($2))
  sum=$((a+b))
  echo $sum
}
check_sum 20 30 
echo "The sum of 300 and 500 is:" 
check_sum 300 500