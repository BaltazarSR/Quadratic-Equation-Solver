import type { SolverModel, SolverState } from '../models/SolverModel';

export class SolverController {
    private model: SolverModel;

    constructor(model: SolverModel) {
        this.model = model;
    }

    get_solver_state(): SolverState {
        return this.model.getState();
    }

    validate_and_calculate(a: string, b: string, c: string): { success: boolean, error?: string } {
        if (!a || a.trim() === "") {
            return { success: false, error: "Please enter the coefficient 'a'" };
        }
        if (!b || b.trim() === "") {
            return { success: false, error: "Please enter the coefficient 'b'" };
        }
        if (!c || c.trim() === "") {
            return { success: false, error: "Please enter the coefficient 'c'" };
        }
        if (a === "0") {
            return { success: false, error: "It is not quadratic" };
        }

        const result = this.model.calculate(a, b, c);
        return { success: true };
    }

    subscribeToSolverState(listener: (state: SolverState) => void) {
        this.model.addListener(listener);
    }

    unsubscribeFromSolverState(listener: (state: SolverState) => void) {
        this.model.removeListener(listener);
    }
}