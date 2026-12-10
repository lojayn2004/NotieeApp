import { Table } from "aws-cdk-lib/aws-dynamodb";
import { Code, Function, Runtime } from "aws-cdk-lib/aws-lambda";
import { Construct } from "constructs";
import { BaseLambda } from "./BaseLambda";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";

// const NODE_RUNTIME_FUNCTION = Runtime.NODEJS_22_X;

// const CODE = Code.fromAsset(
//   path.join(__dirname, "..", "..", "..", "backend", "dist")
// );


type LambdaProps =  {
    notesTable: Table;

}

export class LambdaLayer extends Construct {

    public readonly createNoteFunction: NodejsFunction;
    public readonly deleteNoteFunction: NodejsFunction;
    public readonly updateNoteFunction: NodejsFunction;
    public readonly getNoteByIdFunction: NodejsFunction;
    public readonly getAllNotesFunction: NodejsFunction;

    constructor(scope: Construct, id: string, props: LambdaProps) {
        super(scope, id);


        const noteEnv = {
            NOTES_TABLE_NAME: props.notesTable.tableName
        };



        this.createNoteFunction = new BaseLambda(this, "CreateNoteFunction", {
            entry: 'CreateNote.ts',
            environment: noteEnv    
        });

        this.deleteNoteFunction = new BaseLambda(this, "DeleteNoteFunction", {
            entry: 'DeleteNote.ts', 
            environment: noteEnv

        });
    
        this.updateNoteFunction = new BaseLambda(this, "UpdateNoteFunction", {
            entry: 'UpdateNote.ts',
            environment: noteEnv

        });

        this.getNoteByIdFunction = new BaseLambda(this, "GetNoteByIdFunction", {
            entry: 'GetNoteById.ts',
            environment: noteEnv

        });

        this.getAllNotesFunction = new BaseLambda(this, "GetAllNotesFunction", {  
            entry: 'GetAllNotes.ts',
            environment: noteEnv

        });


        
        props.notesTable.grantWriteData(this.createNoteFunction);
        props.notesTable.grantReadWriteData(this.deleteNoteFunction);
        props.notesTable.grantReadWriteData(this.updateNoteFunction);
        props.notesTable.grantReadData(this.getNoteByIdFunction);
        props.notesTable.grantReadData(this.getAllNotesFunction);
    
    
    
    }



    
}