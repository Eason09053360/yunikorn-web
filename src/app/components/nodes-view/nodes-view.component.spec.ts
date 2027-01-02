/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { NgxSpinnerService } from 'ngx-spinner';

import { NodesViewComponent } from './nodes-view.component';
import { AllocationInfo } from '@app/models/alloc-info.model';
import { NodeInfo } from '@app/models/node-info.model';
import { AppNodeUtilizationsComponent } from '@app/components/app-node-utilizations/app-node-utilizations.component';
import { VerticalBarChartComponent } from '@app/components/vertical-bar-chart/vertical-bar-chart.component';

import { SchedulerService } from '@app/services/scheduler/scheduler.service';
import { MockSchedulerService, MockNgxSpinnerService } from '@app/testing/mocks';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatDividerModule } from '@angular/material/divider';
import { MatSortModule } from '@angular/material/sort';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';

describe('NodesViewComponent', () => {
  let component: NodesViewComponent;
  let fixture: ComponentFixture<NodesViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NodesViewComponent],
      imports: [
        NoopAnimationsModule,
        MatTableModule,
        MatPaginatorModule,
        MatDividerModule,
        MatSortModule,
        MatSelectModule,
      ],
      providers: [
        { provide: SchedulerService, useValue: MockSchedulerService },
        { provide: NgxSpinnerService, useValue: MockNgxSpinnerService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NodesViewComponent, AppNodeUtilizationsComponent, VerticalBarChartComponent],
      imports: [MatFormFieldModule, MatInputModule, ReactiveFormsModule, MatCardModule],
    }).compileComponents();
    fixture = TestBed.createComponent(NodesViewComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should not match the raw resources when filtering', () => {
    const raw = { memory: 2147483648, vcore: 4000 };
    const alloc = new AllocationInfo(
      'default/pod-1',
      'alloc-1',
      null,
      'Memory: 2 GiB, CPU: 4',
      '0',
      'root.default',
      'node-1',
      'app-1',
      'default',
      { resource: raw }
    );
    const node = new NodeInfo(
      'node-1',
      'host-1',
      'rack-1',
      'default',
      'Memory: 2 GiB, CPU: 4',
      'n/a',
      'n/a',
      'n/a',
      'n/a',
      [alloc],
      {},
      { capacity: raw }
    );

    expect(component.filterPredicate(node, 'cpu: 4')).toBe(true);
    expect(component.filterPredicate(node, 'vcore')).toBe(false);
    expect(component.filterPredicate(node, '4000')).toBe(false);
  });
});
