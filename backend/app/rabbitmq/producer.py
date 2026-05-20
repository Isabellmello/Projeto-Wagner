import pika

connection = pika.BlockingConnection(
    pika.ConnectionParameters("localhost")
)

channel = connection.channel()

channel.queue_declare(queue="users")

def send_message(message):

    channel.basic_publish(
        exchange="",
        routing_key="users",
        body=message
    )

    print("Mensagem enviada")