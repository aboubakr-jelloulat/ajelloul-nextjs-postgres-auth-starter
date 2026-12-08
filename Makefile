.PHONY: all clean fclean

all:
	docker compose up --build -d --wait

clean:
	docker compose down

fclean:
	docker compose down --volumes --rmi local
