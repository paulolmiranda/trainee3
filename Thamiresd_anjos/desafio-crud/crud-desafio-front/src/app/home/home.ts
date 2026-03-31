import { ChangeDetectorRef, Component, OnInit, Type} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LivroService} from '../services/livro';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {

  livros: any[] = [];

  constructor(private service: LivroService, private cd: ChangeDetectorRef){}

  ngOnInit(){
    console.log('Home carregamento');
    this.load()
  }

  load(){
    this.service.getAll().subscribe((data: any) => {
      console.log('Dados recebidos:', data);
      this.livros = data;
      this.cd.detectChanges();
    });
  }

  delete(id: number){
    if(confirm('Tem certeza que deseja excluir este livro?')){
      this.service.delete(id).subscribe(() => {
        this.load();
      });
    }
   }
  }