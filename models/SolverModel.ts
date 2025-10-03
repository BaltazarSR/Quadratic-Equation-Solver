export interface SolverState {
    a_coeficient?: string,
    b_coeficient?: string,
    c_coeficient?: string,
    root_1?: string;
    root_2?: string;
}

export class SolverModel {
    private state: SolverState;
    private listeners: Array<(state: SolverState) => void> = [];

    constructor() {
        this.state = {
            root_1: "--",
            root_2: "--"
        };
    }

    addListener(listener: (state: SolverState) => void) {
        this.listeners.push(listener);
    }

    removeListener(listener: (state: SolverState) => void) {
        const index = this.listeners.indexOf(listener);
        if (index > -1) {
        this.listeners.splice(index, 1);
        }
    }

    private notifyListeners() {
        this.listeners.forEach(listener => listener(this.state));
    }

    private prepareNotation(num: number) {
        if (num < 0.001 || num > 99) {
            return num.toExponential(2);
        }
        
        return num.toFixed(2);
    }

    getState(): SolverState {
        return { ...this.state };
    }

    calculate(a: string, b: string, c: string) {
        const A = parseFloat(a);
        const B = parseFloat(b);
        const C = parseFloat(c);

        const discriminant = B * B - 4 * A * C;

        var root_1;
        var root_2;

        if (discriminant < 0) {
            const realPart = this.prepareNotation((-B / (2 * A)));
            const imagPart = this.prepareNotation((Math.sqrt(-discriminant) / (2 * A)));
            root_1 = `${realPart} + ${imagPart}i`;
            root_2 = `${realPart} - ${imagPart}i`;
        } else if (discriminant === 0) {
            const root = this.prepareNotation((-B / (2 * A)));
            root_1 = root;
            root_2 = root;
        } else {
            const sqrtD = Math.sqrt(discriminant);
            root_1 = this.prepareNotation(((-B + sqrtD) / (2 * A)));
            root_2 = this.prepareNotation(((-B - sqrtD) / (2 * A)));
        }
        
        this.state = {
            ...this.state,
            root_1,
            root_2
        };

        this.notifyListeners();
    }
}