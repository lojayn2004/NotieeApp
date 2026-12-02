import { Code, Function, Runtime } from "aws-cdk-lib/aws-lambda";
import { Construct } from "constructs";
import * as path from "path";

const NODE_RUNTIME_FUNCTION = Runtime.NODEJS_22_X;


const CODE = Code.fromAsset(
  path.join(__dirname, "..", "..", "..", "backend", "dist")
);

export class LambdaLayer extends Construct {

    public readonly createNoteFunction: Function;
    public readonly deleteNoteFunction: Function;
    public readonly updateNoteFunction: Function;
    public readonly getNoteByIdFunction: Function;
    public readonly getAllNotesFunction: Function;

    constructor(scope: Construct, id: string) {
        super(scope, id);

        this.createNoteFunction = new Function(this, "CreateNoteFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'functions/CreateNote.handle'

        });



        this.deleteNoteFunction = new Function(this, "DeleteNoteFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'functions/DeleteNote.handle'

        });
    
        this.updateNoteFunction = new Function(this, "UpdateNoteFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'functions/UpdateNote.handle'

        });

        this.getNoteByIdFunction = new Function(this, "GetNoteByIdFunction", {
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'functions/GetNoteById.handle'

        });

        this.getAllNotesFunction = new Function(this, "GetAllNotesFunction", {  
            runtime: NODE_RUNTIME_FUNCTION,
            code: CODE,
            handler: 'functions/GetAllNotes.handle'

        });
    
    
    
    }



    
}