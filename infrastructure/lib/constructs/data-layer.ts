import { AttributeType, BillingMode, Table } from "aws-cdk-lib/aws-dynamodb";
import { Construct } from "constructs";



export class DataLayer extends Construct {

    public readonly NotesTable: Table;

    constructor(scope: Construct, id: string) {

        super(scope, id);
        this.NotesTable = new Table(this, "NotesTable", {
            tableName: "notieee_sync_db",
            partitionKey: {
                name: "userId",
                type: AttributeType.STRING
            },
            sortKey: {
                name: "noteId",
                type: AttributeType.STRING
            },
            billingMode: BillingMode.PAY_PER_REQUEST
        });
    }   
    


    


}