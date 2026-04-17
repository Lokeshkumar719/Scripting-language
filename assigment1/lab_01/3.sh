for ((i=50; i<=100; i++))
do
  if (( i % 3 == 0 && i % 5 != 0 )); then
    echo $i
  fi
done