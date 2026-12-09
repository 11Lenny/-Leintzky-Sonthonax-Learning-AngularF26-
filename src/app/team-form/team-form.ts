import { Component, effect, computed, input, inject } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import { teamService} from '../services/teamService';
import { MatError, MatFormField, MatHint, MatInput, MatLabel } from '@angular/material/input';
// import { MatSelect } from '@angular/material/select';
import  { MatCheckbox } from '@angular/material/checkbox';
import  { MatAutocomplete, MatAutocompleteTrigger, MatOption } from '@angular/material/autocomplete';
import  { MatButton} from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';




@Component({
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatHint,
    MatError,
    MatInput,
    MatLabel,
    // MatSelect,
    MatCheckbox,
    MatAutocompleteTrigger,
    MatAutocomplete,
    MatOption,
    MatButton
  ],
  selector: 'app-team-form',
  styleUrl: './team-form.css',
  templateUrl: './team-form.html',
})
export class TeamForm {
  private fb = inject(FormBuilder);

  teamForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    city: ['', Validators.required],
    championships: [0, Validators.required],
    contender: [false],
  });

  options = ['Montreal', 'Los Angeles', 'New England', 'New York'];

  constructor() {
    effect(() => {
      const id = this.id();

      if (id === undefined) {
        return;
      }

      const team = this.service.teamList().find((t) => t.team.toString() === id);

      if (team) {
        this.teamForm.patchValue(team);
      }
    });
  }

  private service = inject(teamService);

  id = input<string>();
  snackBar = inject(MatSnackBar);

  protected onSubmit() {
    if (this.teamForm.invalid) return;

    const value = this.teamForm.getRawValue();
    // this.service.teamList({ team: Date.now(), ...value });
    this.teamForm.reset({ championships: 0, contender: false });
    // this.teamForm.patchValue(team);
    this.onComplete('Team added successfully')
  }

  onComplete(text: string){
    this.snackBar.open('Team added', 'OK', {duration:2000})
  }

  // onDelete(string) {
  //   this.snackBar.delete('Team deleted', 'OK', {duration:2000})
  // }
}
