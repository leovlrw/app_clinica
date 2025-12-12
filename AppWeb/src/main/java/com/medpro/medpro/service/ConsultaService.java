package com.medpro.medpro.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.medpro.medpro.model.dto.DadosAgendamentoConsulta;
import com.medpro.medpro.model.dto.DadosCancelamentoConsulta;
import com.medpro.medpro.model.entity.Consulta;
import com.medpro.medpro.model.entity.Medico;
import com.medpro.medpro.model.entity.Paciente;
import com.medpro.medpro.repository.ConsultaRepository;
import com.medpro.medpro.repository.MedicoRepository;
import com.medpro.medpro.repository.PacienteRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class ConsultaService {

    @Autowired
    private ConsultaRepository consultaRepository;

    @Autowired
    private PacienteRepository pacienteRepository;

    @Autowired
    private MedicoRepository medicoRepository;

    public Consulta agendar(DadosAgendamentoConsulta dados) {

        // Validação de Paciente
        Paciente paciente = pacienteRepository.findById(dados.idPaciente())
                .orElseThrow(() -> new EntityNotFoundException("Paciente não encontrado."));

        if (!paciente.isAtivo())
            throw new IllegalArgumentException("Paciente inativo.");

        // Validação de Médico
        Medico medico = null;

        if (dados.idMedico() != null) {
            medico = medicoRepository.findById(dados.idMedico())
                    .orElseThrow(() -> new EntityNotFoundException("Médico não encontrado."));

            if (!medico.isAtivo())
                throw new IllegalArgumentException("Médico inativo.");
        }

        // Validações de Conflito de Horário
        LocalDateTime dataHora = dados.dataHora();
        LocalDateTime inicioDia = dataHora.toLocalDate().atStartOfDay();
        LocalDateTime fimDia = dataHora.toLocalDate().atTime(23, 59);

        if (consultaRepository.existsByPacienteAndDataHoraConsultaBetween(paciente, inicioDia, fimDia)) {
            throw new IllegalArgumentException("Paciente já possui agendamento neste dia.");
        }

        if (medico != null && consultaRepository.existsByMedicoAndDataHoraConsulta(medico, dataHora)) {
            throw new IllegalArgumentException("Médico ocupado neste horário.");
        }

        // Escolhe médico aleatório se não informado
        if (medico == null) {
            List<Medico> medicosAtivos = medicoRepository.findByAtivoTrue();
            medicosAtivos.removeIf(m -> consultaRepository.existsByMedicoAndDataHoraConsulta(m, dataHora));

            if (medicosAtivos.isEmpty()) {
                throw new IllegalArgumentException("Nenhum médico disponível neste horário.");
            }
            medico = medicosAtivos.get((int) (Math.random() * medicosAtivos.size()));
        }

        // Criação da Consulta
        Consulta consulta = new Consulta();
        consulta.setPaciente(paciente);
        consulta.setMedico(medico);
        consulta.setDataHoraConsulta(dataHora);
        consulta.setCancelada(false);

        // Validação final na Entidade (Refatorado)
        consulta.verificarDisponibilidadeDeHorario();

        return consultaRepository.save(consulta);
    }

    public void cancelar(DadosCancelamentoConsulta dados) {
        if (!consultaRepository.existsById(dados.idConsulta())) {
            throw new EntityNotFoundException("Consulta não encontrada.");
        }

        var consulta = consultaRepository.getReferenceById(dados.idConsulta());
        
        // Executa cancelamento na Entidade (Refatorado)
        consulta.realizarCancelamento(dados.motivo());
    }
}