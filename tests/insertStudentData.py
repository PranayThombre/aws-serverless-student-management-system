
import json
import boto3

dynamodb = boto3.resource('dynamodb', region_name='eu-west-1')

table = dynamodb.Table('studentData')

def lambda_handler(event, context):

    try:
        student_id = event['studentid']
        name = event['name']
        student_class = event['class']
        age = int(event['age'])

        table.put_item(
            Item={
                'studentid': student_id,
                'name': name,
                'class': student_class,
                'age': age
            }
        )

        return {
            'statusCode': 200,
            'body': json.dumps('Student data saved successfully!')
        }

    except KeyError as e:
        return {
            'statusCode': 400,
            'body': json.dumps(f'Missing field: {e}')
        }

    except Exception as e:
        print(f'Error: {str(e)}')
        return {
            'statusCode': 500,
            'body': json.dumps('Failed to save student data')
        }
