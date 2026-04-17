cnt=20
year=2024

while (( cnt >= 1 ))
do
  if (( year % 400 == 0 )); then
    echo $year
    ((cnt--))
  elif (( year % 4 == 0 && year % 100 != 0 )); then
    echo $year
    ((cnt--))
  fi

  ((year++))
done