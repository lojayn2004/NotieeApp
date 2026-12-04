import { Table } from "aws-cdk-lib/aws-dynamodb";
import { Code, Function, Runtime } from "aws-cdk-lib/aws-lambda";
import { Construct } from "constructs";
import * as path from "path";

const NODE_RUNTIME_FUNCTION = Runtime.NODEJS_22_X;


const CODE = Code.fromAsset(
  path.join(__dirname, "..", "..", "..", "backend", "dist")
);


type LambdaProps =  {
    notesTable: Table;

}

export class LambdaLayer extends Construct {

    public readonly createNoteFunction: Function;
    public readonly deleteNoteFunction: Function;
    public readonly updateNoteFunction: Function;
    public readonly getNoteByIdFunction: Function;
    public readonly getAllNotesFunction: Function;

    constructor(scope: Construct, id: string, props: LambdaProps) {
        super(scope, id);


        const noteEnv = {
            NOTES_TABLE_NAME: props.notesTable.tableName
        };



        this.createNoteFunction = new Function(this, "CreateNoteFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'functions/CreateNote.handle',
            environment: noteEnv    
        });

        this.deleteNoteFunction = new Function(this, "DeleteNoteFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'functions/DeleteNote.handle', 
            environment: noteEnv

        });
    
        this.updateNoteFunction = new Function(this, "UpdateNoteFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'functions/UpdateNote.handle',
            environment: noteEnv

        });

        this.getNoteByIdFunction = new Function(this, "GetNoteByIdFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'functions/GetNoteById.handle',
            environment: noteEnv

        });

        this.getAllNotesFunction = new Function(this, "GetAllNotesFunction", {  
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'functions/GetAllNotes.handle',
            environment: noteEnv

        });


        
        props.notesTable.grantWriteData(this.createNoteFunction);
        props.notesTable.grantReadWriteData(this.deleteNoteFunction);
        props.notesTable.grantReadWriteData(this.updateNoteFunction);
        props.notesTable.grantReadData(this.getNoteByIdFunction);
        props.notesTable.grantReadData(this.getAllNotesFunction);
    
    
    
    }



    
}